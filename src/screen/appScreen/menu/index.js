import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Keyboard,
  RefreshControl,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import imagePath from '../../../theme/imagePath';
import styles from './styles';
import AppHeader from '../../../navigation/appHeader';
import Colors from '../../../theme/colors';
import {useDispatch, useSelector} from 'react-redux';
import {
  deleteMyDishApi,
  getChefSelectedCuisineListApi,
  getDishListApi,
  getMyDishCuisineListApi,
  sendToDishReducer,
} from '../../../appRedux/actions/dishSessionAction';
import {
  CLEAR_ALL_DISH_LIST,
  PAGE_LOADING_MY_DISH,
  PULL_TO_REFRESH_MY_DISH,
  UPDATE_MY_DISH_LIST,
} from '../../../appRedux/constants/dishSessionType';
import PagingLoader from '../../../component/PagingLoader';
import ImageLoadView from '../../../utils/imageLoadView';
import {IMAGE_URL, kUserData} from '../../../appRedux/apis/commonValue';
import {AppConstant} from '../../../constants/appconstant';
import TooltipPop from './TooltipPop';
import DescriptionModal from '../../../component/DescriptionModal';
import {
  setUserDataPayLoad,
  stripeAccountSetupAction,
} from '../../../appRedux/actions/userSessionAction';
import StripeConnect from '../../../utils/StripeConnect';
import {methodShowGuestUserPopUp, setUserData} from '../../../utils/helper';
import {USER_DATA_KEY} from '../../../appRedux/constants/userSessionType';
import {showToastMessage} from '../../../utils/Toast';
import {setData} from '../../../appRedux/apis/keyChain';
import fonts from '../../../theme/fonts';
import {useIsFocused} from '@react-navigation/native';
import CustomAlert from '../../../component/CustomAlert';

let searchTime = null;
const Menu = props => {
  let showMsgOnlyOneTime = false;
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const userData = useSelector(state => state.session.userData);
  const {
    myDishList,
    myDishPageLoading,
    myDishPullToRefresh,
    myDishLastPage,
    chefCuisineList,
  } = useSelector(state => state.dishSession);
  const [stripeModalShow, setStripeModalShow] = useState(false);
  const [stripeConnectURL, setStripeConnectURL] = useState('');
  const [tooltipModal, setTooltipModal] = useState(false);
  const [descriptionModal, setDescriptionModal] = useState(false);
  const [detailCustomerDish, setDetailCustomerDish] = useState({});
  const [itemDetail, setItemDetail] = useState('');
  const [searchDish, setSearchDish] = useState('');
  const [cuisineArr, setCuisineArr] = useState([{id: -1, title: 'All'}]);
  const [select, setSelect] = useState(-1);
  const [searchLoading, setSearchLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [alertVisible, setAlertVisible] = useState(false);
  const [connectStripAlertVisible, setConnectStripAlertVisible] =
    useState(false);

  // useEffect(() => {
  //   //  add All key in cuisine_list array
  //   if (chefCuisineList?.length) {
  //     const transformedArray = chefCuisineList.map(item => item.cuisinetype);
  //     let tempArr = [...transformedArray];
  //     tempArr?.unshift({id: -1, title: 'All'});
  //     setCuisineArr(tempArr);
  //   }
  // }, [chefCuisineList]);

  useEffect(() => {
    AppHeader({
      ...props,
      leftTitle: true,
      leftTitle: 'Menu',
      marginLeft: 20,
    });
    if (!global.guestUser && userData?.id) {
      setIsLoading(true);
      methodGetDishList();
    }
    return () => {
      searchTime = null;
    };
  }, []);

  useEffect(() => {
    if (isFocused && userData?.id) {
      // dispatch(getChefSelectedCuisineListApi());
      methodGetMyDishCuisineList();
    }
    if (global.guestUser && isFocused) {
      methodShowGuestUserPopUp(dispatch);
    }
  }, [isFocused]);

  const methodGetMyDishCuisineList = () => {
    dispatch(getMyDishCuisineListApi()).then(res => {
      // console.log('res==========', res);
      if (res) {
        if (res?.data?.length) {
          const transformedArray = res?.data?.map(item => item.cuisinetype);
          let tempArr = [...transformedArray];
          tempArr?.unshift({id: -1, title: 'All'});
          setCuisineArr(tempArr);
        }
      }
    });
  };

  const methodGetDishList = (page = 1, category = '', text = '') => {
    let request = {
      page: page,
      cuisine_id: category == -1 ? '' : category,
      keyword: text,
    };
    dispatch(getDishListApi(request)).then(res => {
      setSearchLoading(false);
      setIsLoading(false);
    });
  };
  const onScroll = () => {
    if (
      !myDishPageLoading &&
      !myDishPullToRefresh &&
      currentPage < myDishLastPage
    ) {
      dispatch(sendToDishReducer(PAGE_LOADING_MY_DISH, true));
      methodGetDishList(currentPage + 1, select, searchDish);
      setCurrentPage(currentPage + 1);
    }
  };
  const onRefresh = () => {
    dispatch(sendToDishReducer(PULL_TO_REFRESH_MY_DISH, true));
    setCurrentPage(1);
    methodGetDishList(1, select, searchDish);
  };

  const methodFilterWithCuisine = id => {
    if (select == id) {
      return;
    }
    // dispatch(sendToDishReducer(CLEAR_ALL_DISH_LIST, ''));
    setIsLoading(true);
    setSelect(id);
    setCurrentPage(1);
    methodGetDishList(1, id, searchDish);
  };

  const methodDeleteDishApi = () => {
    let data = {
      dish_id: itemDetail?.id,
    };
    dispatch(deleteMyDishApi(data)).then(res => {
      if (res) {
        let tempArr = [...myDishList];
        let idxDish = tempArr?.findIndex(item => item?.id == itemDetail?.id);
        // console.log('idxDish==========',idxDish);
        if (idxDish != -1) {
          tempArr?.splice(idxDish, 1);
        }
        dispatch(sendToDishReducer(UPDATE_MY_DISH_LIST, tempArr));
      }
    });
  };
  // method search section -------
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
      methodGetDishList(1, select, text);
    }, 1000);
  };
  const methodClearSearch = () => {
    setSearchLoading(true);
    setSearchDish('');
    setCurrentPage(1);
    methodGetDishList(1, select, '');
    Keyboard.dismiss();
  };
  // connect strip setUp api -------------
  const methodCallSetupApi = () => {
    dispatch(stripeAccountSetupAction()).then(res => {
      if (res) {
        setStripeConnectURL(res?.data?.stripe_connect_url);
        setStripeModalShow(true);
      }
    });
  };
  const renderItem = ({item}) => {
    return (
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={() => {
          setDetailCustomerDish(item), setDescriptionModal(true);
        }}
        style={styles.view_render}>
        {item?.dishimage?.length ? (
          <ImageLoadView
            source={{uri: IMAGE_URL + item?.dishimage[0]?.media}}
            resizeMode="cover"
            style={styles.img_product}
          />
        ) : (
          <Image
            source={imagePath.placeholder}
            resizeMode="cover"
            style={styles.img_product}
          />
        )}
        <View style={styles.view_flx}>
          <View style={styles.view_cat_row}>
            <View style={styles.view_cate}>
              <Text style={styles.text_cate}>
                {item?.cuisinetype?.length ? item?.cuisinetype[0]?.title : ''}
              </Text>
            </View>
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() => {
                setItemDetail(item), setTooltipModal(true);
              }}>
              <Image
                source={imagePath.more_icon}
                resizeMode="contain"
                style={[styles.img_more, {transform: [{rotate: '90deg'}]}]}
              />
            </TouchableOpacity>
          </View>
          <Text numberOfLines={2} style={styles.text_title}>
            {item?.dish_name}
          </Text>
          <Text style={styles.text_dis}>
            {item?.description ? item?.description.slice(0, 80) : ''}
            {item?.description?.length > 80 ? (
              <Text style={styles.text_more}> ...more</Text>
            ) : (
              <></>
            )}
          </Text>
          <Text numberOfLines={1} style={styles.text_price}>
            ${item?.price}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  const methodCuisineRender = () => {
    return (
      <View style={{height: 50}}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={{marginHorizontal: 15, flexDirection: 'row'}}>
            {cuisineArr?.length ? (
              cuisineArr.map((item, i) => {
                return (
                  <TouchableOpacity
                    key={i}
                    activeOpacity={0.6}
                    onPress={() => {
                      methodFilterWithCuisine(item?.id);
                    }}
                    style={[
                      styles.mapButton,
                      {
                        backgroundColor:
                          select == item?.id
                            ? Colors.primary.APP_COLOR
                            : Colors.primary.WHITE,
                      },
                    ]}>
                    <Text
                      style={[
                        styles.titleText,
                        {
                          color:
                            select == item?.id
                              ? Colors.primary.WHITE
                              : Colors.secondary.DARK_BLACK,
                        },
                      ]}>
                      {item.title}
                    </Text>
                  </TouchableOpacity>
                );
              })
            ) : (
              <></>
            )}
          </View>
        </ScrollView>
      </View>
    );
  };
  const emptyComponent = () => {
    return (
      !isLoading && (
        <View style={styles.view_empty}>
          <Text style={styles.text_empty}>No dish found</Text>
        </View>
      )
    );
  };
  const createChefMsgComponent = () => {
    return (
      <View style={styles.view_empty}>
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => {
            if (global.guestUser && !userData?.id) {
              methodShowGuestUserPopUp(dispatch);
              return;
            }
            if (userData?.is_chef == 0) {
              showToastMessage(
                'Your chef request has already been sent to the admin',
              );
              return;
            }
            if (!userData?.is_chef) {
              props.navigation.navigate('WantChef', {
                whereFrom: 'home',
              });
            }
            if (userData?.is_chef == 1 && !userData?.is_chef_available) {
              props.navigation.navigate('Profile');
            }
          }}
          style={{alignItems: 'center'}}>
          <Image
            source={imagePath.add_icon}
            resizeMode="contain"
            style={styles.img_add}
          />
          {userData?.is_chef == 1 && !userData?.is_chef_available ? (
            <Text
              style={[styles.text_empty, {fontFamily: fonts.Montserrat_Bold}]}>
              Please activate your chef service.
            </Text>
          ) : (
            <>
              <Text style={styles.text_empty}>
                You need to register as a {'\n'} chef to
                <Text style={{fontFamily: fonts.Montserrat_Bold}}>
                  {' '}
                  access this functionality.
                </Text>
              </Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    );
  };
  return (
    <View style={styles.container}>
      {userData?.is_chef == 1 && userData?.is_chef_available ? (
        <>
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
                <ActivityIndicator
                  size={'small'}
                  color={Colors.primary.BLACK}
                />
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
                        style={styles.img_more}
                      />
                    </TouchableOpacity>
                  ) : (
                    <></>
                  )}
                </>
              )}
            </View>
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() => {
                if (userData?.stripe_setup == 0) {
                  showMsgOnlyOneTime = false;
                  setConnectStripAlertVisible(true);
                } else {
                  props.navigation.navigate('AddDish', {
                    methodAddDishCb: status => {
                      if (status) {
                        setIsLoading(true);
                        setCurrentPage(1);
                        methodGetDishList(1, select, searchDish);
                      }
                    },
                  });
                }
              }}>
              <Image
                source={imagePath.addIcon}
                resizeMode="contain"
                style={styles.addImg}
              />
            </TouchableOpacity>
          </View>
          {methodCuisineRender()}
          <FlatList
            data={myDishList}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString()}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={
              isLoading && (
                <ActivityIndicator
                  size={'large'}
                  color={Colors.primary.BLACK}
                />
              )
            }
            ListEmptyComponent={emptyComponent()}
            contentContainerStyle={{flexGrow: 1}}
            onEndReached={onScroll}
            onEndReachedThreshold={0.8}
            refreshControl={
              <RefreshControl
                refreshing={myDishPullToRefresh}
                onRefresh={onRefresh}
              />
            }
            ListFooterComponent={
              <View style={{marginBottom: 10}}>
                {myDishPageLoading && <PagingLoader />}
              </View>
            }
          />
        </>
      ) : (
        createChefMsgComponent()
      )}
      <TooltipPop
        modalVisible={tooltipModal}
        onCancel={() => {
          setTooltipModal(false);
          setItemDetail('');
        }}
        onDelete={() => {
          setTooltipModal(false), setAlertVisible(true);
          // Alert.alert(
          //   AppConstant.appName,
          //   'Do you want to delete this dish',
          //   [
          //     {
          //       text: 'Cancel',
          //       onPress: () => {},
          //       style: 'cancel',
          //     },
          //     {
          //       text: 'OK',
          //       onPress: () => {
          //         methodDeleteDishApi();
          //       },
          //     },
          //   ],
          // );
        }}
        onEdit={() => {
          setTooltipModal(false);
          props.navigation.navigate('AddDish', {
            DishDetail: itemDetail,
          });
        }}
      />
      <DescriptionModal
        visible={descriptionModal}
        onCancel={() => {
          setDescriptionModal(false);
        }}
        detail={detailCustomerDish}
        type={'onlyDetail'}
      />
      {stripeModalShow ? (
        <StripeConnect
          stripe_url={stripeConnectURL}
          visible={stripeModalShow}
          onCompletion={response => {
            if (response) {
              let userData = {...global?.userData};
              userData.stripe_setup = 1;
              setData(kUserData, userData);
              setUserData(userData);
              dispatch(setUserDataPayLoad(USER_DATA_KEY, userData));
              if (!showMsgOnlyOneTime) {
                showToastMessage(
                  'Your account create is successfully. you can add meal',
                  'success',
                );
              }
            } else {
              if (!showMsgOnlyOneTime) {
                showToastMessage(
                  'There seems to be a problem while creating your account. Please try again!',
                );
              }
            }
            showMsgOnlyOneTime = true;
            setStripeModalShow(false);
            setStripeConnectURL('');
          }}
        />
      ) : (
        <></>
      )}
      <CustomAlert
        visible={alertVisible}
        message="Do you want to delete this dish"
        onCancel={() => setAlertVisible(false)}
        onConfirm={() => {
          setAlertVisible(false);
          methodDeleteDishApi();
        }}
        confirmText="OK"
        cancelText="Cancel"
        showCancel={true}
      />
      <CustomAlert
        visible={connectStripAlertVisible}
        message="You need to connect your Stripe account to add dishes"
        onCancel={() => setConnectStripAlertVisible(false)}
        onConfirm={() => {
          setConnectStripAlertVisible(false);
          methodCallSetupApi();
        }}
      />
    </View>
  );
};
export default Menu;
