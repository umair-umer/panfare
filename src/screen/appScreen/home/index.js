import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  DeviceEventEmitter,
  FlatList,
  Image,
  Keyboard,
  Platform,
  RefreshControl,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import styles from './styles';
import imagePath from '../../../theme/imagePath';
import Colors from '../../../theme/colors';
import {useDispatch, useSelector} from 'react-redux';
import {
  getProfileApi,
  unreadNotificationCountReq,
} from '../../../appRedux/actions/userSessionAction';
import {
  getCartCountApi,
  getUserHomeListApi,
  reportChefApi,
  sendToDishReducer,
  updateDeviceTokenReqApi,
} from '../../../appRedux/actions/dishSessionAction';
import GoogleSearch from '../../../utils/googleSearch';
import ImageLoadView from '../../../utils/imageLoadView';
import {IMAGE_URL} from '../../../appRedux/apis/commonValue';
import Swiper from 'react-native-swiper';
import PagingLoader from '../../../component/PagingLoader';
import {
  DEVICE_INFO,
  getNotchHeight,
  methodShowGuestUserPopUp,
} from '../../../utils/helper';
import {geoCurrentLocation} from '../../../permissions/getLocation';
import messaging from '@react-native-firebase/messaging';
import {TouchableWithoutFeedback} from 'react-native-gesture-handler';
import PushNotificationConfig from '../../../utils/pushNotificationConfig';
import ReportModal from './reportModal';
import {CHEF_ID_TYPE} from '../../../appRedux/constants/dishSessionType';
import {socketConnectionCheck} from '../../../utils/socket';
import {useIsFocused} from '@react-navigation/native';

let searchTime = null;
const Home = props => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const {cartCount} = useSelector(state => state.dishSession);
  const {userData, unreadNotificationCount} = useSelector(
    state => state.session,
  );
  const {homePageFilterData} = useSelector(state => state.dishSession);
  const [showGooglePlace, setShowGooglePlace] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [searchDish, setSearchDish] = useState('');
  const [userAddress, setUserAddress] = useState({
    latitude: '',
    longitude: '',
    address: '',
  });
  const [chefDataArr, setChefDataArr] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [refreshing, setRefreshing] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [lastPageCount, setLastPageCount] = useState(0);
  const [showReportModal, setShowReportModal] = useState(false);
  const [chefReportId, setChefReportId] = useState(0);

  useEffect(() => {
    socketConnectionCheck();
    global.showAlertOneTime = 1;
    if (!global.guestUser && userData?.id) {
      setTimeout(() => {
        methodUnreadNotificationCount();
      }, 600);
      dispatch(getProfileApi());
      setTimeout(() => {
        methodUpdateDeviceDetail();
      }, 1000);
    }

    // ---- notification----
    if (Platform.OS == 'ios') {
      requestUserPermission();
    } else {
      createNotificationListeners();
    }

    return () => {
      searchTime = null;
    };
  }, []);

  useEffect(() => {
    setIsLoading(true);
    setCurrentPage(1);
    if (homePageFilterData && (userData?.id || global.guestUser)) {
      methodHomePageApi(userAddress, searchDish, 1);
    } else if (userData?.id || global.guestUser) {
      methodCurrentLoc();
    }
  }, [homePageFilterData]);

  // show rating popUp
  useEffect(() => {
    if (isFocused) {
      const ratingPopUpShowLis = DeviceEventEmitter.addListener(
        'rating_listner',
        response => {
          // console.log('response-rating_listner--------',response);

          if (response) {
            setShowGooglePlace(false);
            setShowReportModal(false);
            props.navigation.navigate('ReviewModalScreen', {
              userDetail: response?.data?.chefdetail,
              order_id: response?.data?.id,
            });
          }
        },
      );
      return () => {
        ratingPopUpShowLis.remove();
      };
    }
  }, [isFocused]);

  const methodUnreadNotificationCount = () => {
    dispatch(unreadNotificationCountReq());
  };
  // Notification listener ----***----
  const requestUserPermission = async () => {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      createNotificationListeners();
    }
  };

  const goToNotificationNavigation = request => {
    let convertData = request?.data;
    if (convertData) {
      if (
        convertData?.notification_type == 'Order_place' ||
        convertData?.notification_type == 'Order_canceled' ||
        convertData?.notification_type == 'Order_rejected' ||
        convertData?.notification_type == 'Order_delivered' ||
        convertData?.notification_type == 'Order_request' ||
        convertData?.notification_type == 'Discount_request' ||
        convertData?.notification_type == 'Order_confirmation' ||
        convertData?.notification_type == 'Order_pickup' ||
        convertData?.notification_type == 'Order_prepared'
      ) {
        props.navigation.navigate('BottomTab', {screen: 'Orders'});
        setTimeout(() => {
          DeviceEventEmitter.emit(
            'FromNotificationSecondTab',
            convertData?.notification_type,
          );
        }, 1000);
      } else if (convertData?.notification_type == 'Chef_confirmation') {
        dispatch(getProfileApi());
        setTimeout(() => {
          props.navigation.navigate('BottomTab', {screen: 'Profile'});
        }, 200);
      } else if (convertData?.notification_type == 'new_chef_notification') {
        dispatch(sendToDishReducer(CHEF_ID_TYPE, convertData?.notify_from));
        props.navigation.navigate('ProductDetails');
      } else if (convertData?.notification_type == 'Discount_approved') {
        props.navigation.navigate('Checkout', {whereFrom: 'Notification'});
      } else {
        props.navigation.navigate('Notification');
      }
    }
  };

  const createNotificationListeners = async () => {
    await messaging().onMessage(async remoteMessage => {
      if (remoteMessage) {
        // console.log('remoteMessage================',remoteMessage);
        methodUnreadNotificationCount();
      }
    });
    // When the application is running, but in the background
    await messaging().onNotificationOpenedApp(async remoteMessage => {
      // console.log("remoteMessage=========", remoteMessage);
      if (remoteMessage) {
        goToNotificationNavigation(remoteMessage);
      }
    });

    // notification app kill
    await messaging()
      .getInitialNotification()
      .then(async remoteMessage => {
        if (remoteMessage) {
          goToNotificationNavigation(remoteMessage);
        }
      });
  };

  const methodUpdateDeviceDetail = () => {
    let request = {
      device_uniqueid: DEVICE_INFO.device_uniqueid,
      device_type: DEVICE_INFO.device_type,
      device_token: DEVICE_INFO.device_token,
    };
    dispatch(updateDeviceTokenReqApi(request));
  };

  const methodCurrentLoc = type => {
    if (type != 'onBtn') {
      setIsLoading(true);
    }
    geoCurrentLocation(res => {
      // console.log('res===geoCurrentLocation========', res);
      if (res && res?.latitude && res?.longitude && res?.address) {
        let obj = {
          latitude: res?.latitude ? res?.latitude : '',
          longitude: res?.longitude ? res?.longitude : '',
          address: res?.address ? res?.address : '',
        };
        setUserAddress(obj);
        methodHomePageApi(obj, searchDish, 1);
      } else if (type != 'onBtn') {
        let obj = {
          latitude: userData?.chefaddress?.latitude
            ? Number(userData?.chefaddress?.latitude)
            : '',
          longitude: userData?.chefaddress?.longitude
            ? Number(userData?.chefaddress?.longitude)
            : '',
          address: userData?.chefaddress?.address
            ? userData?.chefaddress?.address
            : '',
        };
        setUserAddress(obj);
        methodHomePageApi(obj, searchDish, 1);
      } else {
        setIsLoading(false);
      }
    });
  };

  const methodHomePageApi = (address, keyword = '', page) => {
    let request = {
      page: page,
      latitude: address?.latitude ? address?.latitude : '',
      longitude: address?.longitude ? address?.longitude : '',
      keyword: keyword,
      causine_id: homePageFilterData?.cuisine_id
        ? homePageFilterData?.cuisine_id
        : '',
      max_range: homePageFilterData?.max_range
        ? homePageFilterData?.max_range
        : '',
      min_range: homePageFilterData?.min_range
        ? homePageFilterData?.min_range
        : '',
      rating: homePageFilterData?.rating ? homePageFilterData?.rating : '',
    };
    dispatch(getUserHomeListApi(request)).then(res => {
      if (res && res?.data) {
        if (page == 1) {
          setChefDataArr([]);
          setChefDataArr(res?.data?.data);
          setLastPageCount(res?.data?.last_page);
        } else {
          setChefDataArr([...chefDataArr, ...res?.data?.data]);
          setLastPageCount(res?.data?.last_page);
        }
      }
      setIsLoading(false);
      setSearchLoading(false);
      setRefreshing(false);
      setIsPageLoading(false);
    });
  };

  const onScroll = () => {
    if (!isPageLoading && !refreshing && currentPage < lastPageCount) {
      setIsPageLoading(true);
      methodHomePageApi(userAddress, searchDish, currentPage + 1);
      setCurrentPage(currentPage + 1);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    setCurrentPage(1);
    methodHomePageApi(userAddress, searchDish, 1);
  };

  const methodCuisineRender = item => {
    let cuisineArr = item?.chefcauisine || [];
    let displayedCuisines = cuisineArr.slice(0, 3); // Get the first 3 items
    let remainingCount = cuisineArr.length - displayedCuisines.length;

    return (
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          {displayedCuisines?.length ? (
            displayedCuisines.map((data, i) => {
              return (
                <View key={i} style={styles.view_cuisine}>
                  {i != 0 ? (
                    <Text style={styles.text_uniCode}>{'\u2B24'}</Text>
                  ) : (
                    <></>
                  )}
                  <Text style={styles.dishName}>
                    {data?.cuisinetype?.title}
                  </Text>
                </View>
              );
            })
          ) : (
            <></>
          )}
          {remainingCount > 0 && (
            <Text style={[styles.dishName, {marginLeft: 6}]}>
              & +{remainingCount}
            </Text>
          )}
        </View>
      </ScrollView>
    );
  };

  const methodReportApi = async text => {
    let data = {
      // user_id: global?.userData?.id,
      chef_id: chefReportId,
      reason: text,
    };
    dispatch(reportChefApi(data)).then(res => {
      if (res && res?.status) {
        let tempArr = [...chefDataArr];
        let CIdx = tempArr?.findIndex(d => d?.id == chefReportId);
        if (CIdx != -1) {
          tempArr?.splice(CIdx, 1);
        }
        setChefDataArr(tempArr);
      }
    });
  };

  const ChefsItem = ({item}) => {
    let dishImgArr = item?.dishimage || [];
    let displayedDishImg = dishImgArr.slice(0, 3);
    return (
      <View style={styles.renderView}>
        <View>
          <Swiper
            style={styles.wrapper}
            showsButtons={false}
            dot={<View style={styles.view_dot} />}
            activeDot={<View style={styles.view_active_dot} />}>
            {displayedDishImg?.length ? (
              displayedDishImg?.map((data, i) => {
                return (
                  <TouchableOpacity
                    key={i}
                    activeOpacity={0.9}
                    onPress={() => {
                      dispatch(sendToDishReducer(CHEF_ID_TYPE, item?.id));
                      props.navigation.navigate('ProductDetails', {
                        chefDetail: item,
                      });
                    }}>
                    <ImageLoadView
                      source={{uri: IMAGE_URL + data?.media}}
                      resizeMode="cover"
                      style={styles.listImg}
                    />
                  </TouchableOpacity>
                );
              })
            ) : (
              <></>
            )}
          </Swiper>
        </View>
        {!global.guestUser && userData?.id ? (
          <TouchableOpacity
            onPress={() => {
              setChefReportId(item?.id);
              setShowReportModal(true);
            }}
            activeOpacity={0.6}
            style={{
              position: 'absolute',
              top: 10,
              right: 10,
            }}>
            <Image
              source={imagePath.more_icon}
              resizeMode="contain"
              style={[styles.img_more, {transform: [{rotate: '90deg'}]}]}
            />
          </TouchableOpacity>
        ) : (
          <></>
        )}
        <TouchableWithoutFeedback
          activeOpacity={0.9}
          onPress={() => {
            dispatch(sendToDishReducer(CHEF_ID_TYPE, item?.id));
            props.navigation.navigate('ProductDetails', {
              chefDetail: item,
            });
          }}
          style={styles.view_flx}>
          <View style={styles.userView}>
            {item?.profile_picture ? (
              <ImageLoadView
                source={{uri: IMAGE_URL + item?.profile_picture}}
                resizeMode="cover"
                style={styles.userImg}
              />
            ) : (
              <Image
                source={imagePath.userLogo}
                resizeMode="contain"
                style={styles.userImg}
              />
            )}
            <View style={{flex: 1}}>
              <Text numberOfLines={2} style={styles.nameText}>
                {item?.name}
              </Text>
              {methodCuisineRender(item)}
            </View>
          </View>
          {/* <View style={styles.view_more}> */}

          {item?.avg_rating ? (
            <View style={styles.view_rating}>
              <Image
                source={imagePath.starImg}
                resizeMode="contain"
                style={styles.starImg}
              />
              <Text style={[styles.nameText, {marginHorizontal: 4}]}>
                {Number(item?.avg_rating).toFixed(1)}
              </Text>
            </View>
          ) : (
            <></>
          )}
          {/* </View> */}
        </TouchableWithoutFeedback>
      </View>
    );
  };

  const emptyComponent = () => {
    return (
      !isLoading && (
        <View style={styles.view_empty}>
          <Text style={styles.text_empty}>No chef found</Text>
        </View>
      )
    );
  };

  const methodSearchKey = text => {
    setSearchDish(text);
    if (text == ' ') {
      return;
    }
    setSearchLoading(true);
    if (searchTime) {
      clearTimeout(searchTime);
    }
    searchTime = setTimeout(() => {
      setCurrentPage(1);
      methodHomePageApi(userAddress, text, 1);
    }, 1000);
  };

  const methodClearSearch = () => {
    setSearchLoading(true);
    setSearchDish('');
    setCurrentPage(1);
    methodHomePageApi(userAddress, '', 1);
    Keyboard.dismiss();
  };

  return (
    <View style={styles.container}>
      <View style={[styles.headerView, {marginTop: getNotchHeight()}]}>
        <TouchableOpacity
          onPress={() => {
            setShowGooglePlace(true);
          }}
          activeOpacity={0.6}
          style={styles.view_row}>
          <Image
            source={imagePath.location}
            resizeMode="contain"
            style={styles.mapPin}
          />
          <View style={{marginHorizontal: 5, flex: 0.95}}>
            <Text numberOfLines={3} style={styles.addText}>
              {userAddress?.address ? userAddress?.address : 'Add address'}
            </Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => {
            global.showAlertOneTime = 1;
            methodCurrentLoc('onBtn');
          }}
          hitSlop={{left: 10, right: 5, bottom: 10, top: 5}}
          style={{marginLeft: 8, marginRight: 12}}>
          <Image
            source={imagePath.target}
            resizeMode="contain"
            style={styles.downArrow}
          />
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => {
            if (global.guestUser) {
              methodShowGuestUserPopUp(dispatch);
              return;
            }
            props.navigation.navigate('Notification');
          }}>
          <Image
            source={imagePath.bell}
            resizeMode="contain"
            style={styles.notification_icon}
          />
          {unreadNotificationCount > 0 ? (
            <View style={styles.view_count_notif}>
              <Text style={styles.text_unread}>
                {unreadNotificationCount > 9 ? '+9' : unreadNotificationCount}
              </Text>
            </View>
          ) : (
            <></>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.searchView}>
        <View style={styles.inputView}>
          <Image
            source={imagePath.searchImg}
            resizeMode="contain"
            style={styles.searchImg}
          />
          <TextInput
            placeholder="Search..."
            placeholderTextColor={Colors.secondary.WHITE_GOST}
            style={styles.text_search}
            value={searchDish}
            onChangeText={text => {
              if (text?.length == 1) {
                text = text?.trim();
              }
              methodSearchKey(text);
            }}
          />
          {searchLoading ? (
            <ActivityIndicator size={'small'} color={Colors.primary.BLACK} />
          ) : (
            <>
              {searchDish ? (
                <TouchableOpacity
                  activeOpacity={0.6}
                  onPress={() => {
                    methodClearSearch();
                  }}>
                  <Image
                    source={imagePath.cross}
                    resizeMode="contain"
                    style={styles.img_cross}
                  />
                </TouchableOpacity>
              ) : (
                <></>
              )}
            </>
          )}
        </View>
        <View>
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => {
              props.navigation.navigate('FilterScreen');
            }}>
            <Image
              source={
                homePageFilterData?.filterApply
                  ? imagePath.filterBlue
                  : imagePath.filterIcon
              }
              resizeMode="contain"
              style={styles.filterImg}
            />
          </TouchableOpacity>
          {/* {homePageFilterData?.filterApply ? (
            <View style={styles.view_dotFilter} />
          ) : (
            <></>
          )} */}
        </View>
      </View>
      {chefDataArr?.length ? (
        <Text style={styles.chefText}>Chef's Nearby</Text>
      ) : (
        <></>
      )}
      <FlatList
        data={chefDataArr}
        renderItem={ChefsItem}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          isLoading && (
            <ActivityIndicator size={'large'} color={Colors.primary.BLACK} />
          )
        }
        ListEmptyComponent={emptyComponent()}
        contentContainerStyle={{flexGrow: 1}}
        onEndReached={onScroll}
        onEndReachedThreshold={0.8}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListFooterComponent={
          <View style={{marginBottom: 10}}>
            {isPageLoading && <PagingLoader />}
          </View>
        }
      />

      <TouchableOpacity
        style={{
          position: 'absolute',
          bottom: 20,
          right: 10,
          display: userData?.id ? 'flex' : 'none',
        }}
        onPress={() => {
          props.navigation.navigate('Checkout', {
            methodCallBack: () => {
              dispatch(getCartCountApi());
            },
          });
        }}>
        <Image
          source={imagePath.cart}
          resizeMode="contain"
          style={styles.img_cart}
        />
        {cartCount > 0 && (
          <View style={styles.view_count_cart}>
            <Text style={styles.text_unread}>
              {cartCount > 9 ? '+9' : cartCount}
            </Text>
          </View>
        )}
      </TouchableOpacity>

      {showGooglePlace && (
        <GoogleSearch
          showGoogleSearch={showGooglePlace}
          myData={userAddress?.address}
          onBack={() => {
            setShowGooglePlace(false);
          }}
          onSubmit={res => {
            setIsLoading(true);
            setShowGooglePlace(false);
            setCurrentPage(1);
            let obj = {
              latitude: res?.latitude ? res?.latitude : '',
              longitude: res?.longitude ? res?.longitude : '',
              address: res?.address ? res?.address : '',
            };
            setUserAddress(obj);
            methodHomePageApi(obj, searchDish, 1);
          }}
        />
      )}
      {showReportModal && (
        <ReportModal
          modalVisible={showReportModal}
          onCancel={() => {
            setShowReportModal(false);
          }}
          onSubmit={res => {
            setShowReportModal(false);
            methodReportApi(res);
          }}
        />
      )}
      {Platform.OS == 'android' ? (
        <PushNotificationConfig
          onPress={res => goToNotificationNavigation(res)}
        />
      ) : (
        <View />
      )}
    </View>
  );
};
export default Home;
