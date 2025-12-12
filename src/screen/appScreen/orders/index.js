import React, {useEffect, useRef, useState} from 'react';
import {
  ActivityIndicator,
  Animated,
  DeviceEventEmitter,
  FlatList,
  Image,
  Keyboard,
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import imagePath from '../../../theme/imagePath';
import styles from './styles';
import AppHeader from '../../../navigation/appHeader';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import {useDispatch, useSelector} from 'react-redux';
import {
  addDiscountReqApi,
  getMyOrderListApi,
  orderStatusUpdateApi,
} from '../../../appRedux/actions/dishSessionAction';
import ImageLoadView from '../../../utils/imageLoadView';
import {IMAGE_URL} from '../../../appRedux/apis/commonValue';
import BookingType from './bookingType';
import TabButtonView from './tabButtonView';
import {TextInput} from 'react-native-gesture-handler';
import moment from 'moment';
import DiscountRender from './discountRender';
import DiscountAmountModal from '../../../component/discountAmount';
import {useIsFocused} from '@react-navigation/native';
import {methodShowGuestUserPopUp} from '../../../utils/helper';

let searchTime = null;
const Orders = props => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const userData = useSelector(state => state.session.userData);
  const [discountModal, setDiscountModal] = useState(false);
  const [discountDetail, setDiscountDetail] = useState('');

  const [searchDish, setSearchDish] = useState('');
  const [searchEnable, setSearchEnable] = useState(false);
  const [userIsChef, setUserIsChef] = useState(false);
  const [tabType, setTabType] = useState('Placed');
  const [select, setSelect] = useState('upcoming');
  const [isLoading, setIsLoading] = useState(false);
  const [arrOrderPlaced, setArrOrderPlaced] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [refreshing, setRefreshing] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [lastPageCount, setLastPageCount] = useState(0);
  const searchHeight = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (global.guestUser && !userData?.id && isFocused) {
      methodShowGuestUserPopUp(dispatch);
    }
  }, [isFocused]);

  useEffect(() => {
    AppHeader({
      ...props,
      leftTitle: true,
      leftTitle: 'Orders',
      rightIcon_tow: true,
      rightIcon: searchEnable ? imagePath.cross : imagePath.searchImg,
      rightIconClick: () => {
        if (global.guestUser && !userData?.id) {
          methodShowGuestUserPopUp(dispatch);
          return;
        }
        setSearchEnable(prevState => !prevState);
        if (searchDish) {
          methodClearSearch();
        }
      },
      heightShareImg: 20,
      widthShareImg: 20,
    });
  }, [searchEnable, searchDish]);

  useEffect(() => {
    Animated.timing(searchHeight, {
      toValue: searchEnable ? 60 : 0,
      duration: 400,
      useNativeDriver: false,
    }).start();
  }, [searchEnable]);

  useEffect(() => {
    if (!global.guestUser && userData?.id) {
      setIsLoading(true);
      methodGetOrderList();
    }

    const notificationTypeLis = DeviceEventEmitter.addListener(
      'FromNotificationSecondTab',
      type => {
        console.log('type-----fromlistner ------>>>', type);
        if (type) {
          methodFromNotificationType(type);
        }
      },
    );

    return () => {
      searchTime = null;
      notificationTypeLis.remove();
    };
  }, []);

  useEffect(() => {
    methodCheckUserIsChef();
  }, [userData]);

  // show rating popUp
  useEffect(() => {
    if (isFocused) {
      const ratingPopUpShowLis = DeviceEventEmitter.addListener(
        'rating_listner',
        response => {
          if (response) {
            // console.log('response--rating_listner--->>>',response);

            setDiscountModal(false);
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

  const methodFromNotificationType = type => {
    if (
      (type == 'Discount_request' || type == 'Order_request') &&
      userData?.is_chef == 1
    ) {
      setSearchDish('');
      setIsLoading(true);
      setArrOrderPlaced([]);
      setTabType('Received');
      setCurrentPage(1);
      setSelect('upcoming');
      methodGetOrderList(1, 'upcoming', 'Received');
    } else if (
      type == 'Order_canceled' ||
      type == 'Order_rejected' ||
      type == 'Order_delivered'
    ) {
      setSearchDish('');
      setIsLoading(true);
      setArrOrderPlaced([]);
      setTabType('Placed');
      setCurrentPage(1);
      setSelect('past');
      methodGetOrderList(1, 'past', 'Placed');
    } else if (
      type == 'Order_place' ||
      type == 'Order_confirmation' ||
      type == 'Order_prepared' ||
      type == 'Order_pickup'
    ) {
      setSearchDish('');
      setIsLoading(true);
      setArrOrderPlaced([]);
      setTabType('Placed');
      setCurrentPage(1);
      setSelect('upcoming');
      methodGetOrderList(1, 'upcoming', 'Placed');
    }
  };

  const methodGetOrderList = (
    page = 1,
    subType = 'upcoming',
    type = 'Placed',
    text = '',
  ) => {
    let request = {
      page: page,
      type: type == 'Placed' ? 'customer' : 'chef',
      sub_type: subType,
      keyword: text,
    };
    dispatch(getMyOrderListApi(request)).then(res => {
      let discountItem = [];
      if (res && res?.discountdata?.length) {
        let filterDiscount = res?.discountdata?.filter(
          item => item?.discount_request_status == 1,
        );
        discountItem = [...filterDiscount];
      }
      if (res && res?.data) {
        let OrderArr =
          discountItem?.length && type != 'Placed'
            ? [...discountItem, ...res?.data?.data]
            : [...res?.data?.data];

        if (page == 1) {
          setArrOrderPlaced([]);
          setArrOrderPlaced(OrderArr);
          setLastPageCount(res?.data?.last_page);
        } else {
          setArrOrderPlaced([...arrOrderPlaced, ...res?.data?.data]);
          setLastPageCount(res?.data?.last_page);
        }
      }
      setIsLoading(false);
      setRefreshing(false);
      setIsPageLoading(false);
    });
  };

  const onScroll = () => {
    if (!isPageLoading && !refreshing && currentPage < lastPageCount) {
      setIsPageLoading(true);
      methodGetOrderList(currentPage + 1, select, tabType, searchDish);
      setCurrentPage(currentPage + 1);
    }
  };

  const onRefresh = () => {
    setIsLoading(false);
    setRefreshing(true);
    setCurrentPage(1);
    methodGetOrderList(1, select, tabType, searchDish);
  };

  const methodChangeBookingType = type => {
    if (select == type) {
      return;
    }
    setSelect(type);
    if (global.guestUser && !userData?.id) {
      methodShowGuestUserPopUp(dispatch);
      return;
    }
    setIsLoading(true);
    setArrOrderPlaced([]);
    setCurrentPage(1);
    setSearchDish('');
    methodGetOrderList(1, type, tabType);
  };

  const methodCheckUserIsChef = () => {
    if (userData?.is_chef == 1) {
      setUserIsChef(true);
    } else {
      setTabType('Placed');
      setUserIsChef(false);
    }
  };

  const methodChangeTab = type => {
    if (tabType == type) {
      return;
    }
    setSearchDish('');
    setIsLoading(true);
    setArrOrderPlaced([]);
    setTabType(type);
    setCurrentPage(1);
    setSelect('upcoming');
    methodGetOrderList(1, 'upcoming', type);
  };

  const methodShowOrderStatus = status => {
    let obj = {
      title: '',
      color: '',
    };
    if (status == 'pending') {
      obj.title = 'Pending';
      obj.color = Colors.primary.YELLOW;
    } else if (status == 'Accept') {
      obj.title = 'Accepted';
      obj.color = Colors.secondary.DARK_BLUE;
    } else if (status == 'Preparing') {
      obj.title = 'Food is being Prepared';
      obj.color = Colors.secondary.DARK_BLUE;
    } else if (status == 'Ready') {
      obj.title = 'Ready for Pickup';
      obj.color = Colors.primary.SKY_BLUE;
    } else if (status == 'Delivered') {
      obj.title = 'Picked Up';
      obj.color = Colors.secondary.DARK_MINT;
    } else if (status == 'Reject') {
      obj.title = 'Rejected';
      obj.color = Colors.secondary.RED_MINT;
    } else if (status == 'canceled') {
      obj.title = 'Canceled';
      obj.color = Colors.secondary.RED_MINT;
    }
    return obj;
  };

  const orderRenderItem = ({item, index}) => {
    let dishArr = item?.dishdetail || [];
    let cuisineArr = item?.chefdetail?.chefcauisine || [];
    return (
      <View style={styles.renderView}>
        <View style={[styles.profileView, {marginTop: 15}]}>
          <View>
            {item?.chefdetail?.profile_picture ? (
              <ImageLoadView
                source={{uri: IMAGE_URL + item?.chefdetail?.profile_picture}}
                resizeMode="cover"
                style={styles.profileImg}
              />
            ) : (
              <Image
                source={imagePath.userLogo}
                resizeMode="contain"
                style={styles.profileImg}
              />
            )}
            <View
              style={{
                ...styles.view_rate,
                display: item?.is_chef_rating ? 'flex' : 'none',
              }}>
              <Image
                source={imagePath.starImg}
                resizeMode="contain"
                style={styles.img_star}
              />
              <Text style={styles.text_rate}>
                {Number(item?.is_chef_rating).toFixed(1)}
              </Text>
            </View>
          </View>
          <View style={{marginLeft: 8, flex: 1, marginTop: 12}}>
            <Text numberOfLines={1} style={styles.userName}>
              {item?.chefdetail?.name}
            </Text>
            <View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={{flexDirection: 'row', marginVertical: 5}}>
                  {cuisineArr?.length ? (
                    cuisineArr.map((data, i) => {
                      return (
                        <View key={i} style={styles.mapView}>
                          {i != 0 ? (
                            <Text style={styles.text_uniCode}>{'\u2B24'}</Text>
                          ) : (
                            <></>
                          )}
                          <Text style={styles.titleText}>
                            {data?.cuisinetype?.title}
                          </Text>
                        </View>
                      );
                    })
                  ) : (
                    <></>
                  )}
                </View>
              </ScrollView>
            </View>
            {item?.orderscheduledetail && item?.order_status != 'Delivered' ? (
              <View style={[styles.view_asap, {marginTop: 5}]}>
                <Image
                  source={imagePath.iconTimer}
                  resizeMode="contain"
                  style={styles.img_asap}
                />
                <Text style={styles.text_asap}>
                  {moment(item?.orderscheduledetail?.order_date).format(
                    'MMMM Do',
                  )}
                </Text>
                <Text style={[styles.text_asap, {marginLeft: 5}]}>
                  {moment(
                    item?.orderscheduledetail?.start_time,
                    'HH:mm:ss',
                  ).format('hh:mm a')}{' '}
                  -{' '}
                </Text>
                <Text style={styles.text_asap}>
                  {moment(
                    item?.orderscheduledetail?.end_time,
                    'HH:mm:ss',
                  ).format('hh:mm a')}
                </Text>
              </View>
            ) : (
              <></>
              //   <View style={[styles.view_asap, {marginTop: 5}]}>
              //   <Image
              //     source={imagePath.iconTimer}
              //     resizeMode="contain"
              //     style={styles.img_asap}
              //   />
              //   <Text style={styles.text_asap}>
              //     {moment.utc(item?.created_at).local().format(
              //       'MMMM Do',
              //     )}
              //   </Text>
              //   <Text style={[styles.text_asap, {marginLeft: 5}]}>
              //     {moment.utc(
              //       item?.created_at,
              //       'HH:mm:ss',
              //     ).local().format('hh:mm a')}
              //   </Text>

              // </View>
            )}
            <View
              style={[
                styles.view_asap,
                {
                  marginTop: 5,
                  display:
                    item?.delivery_date && item?.order_status == 'Delivered'
                      ? 'flex'
                      : 'none',
                },
              ]}>
              <Image
                source={imagePath.iconTimer}
                resizeMode="contain"
                style={styles.img_asap}
              />
              <Text style={styles.text_asap}>
                {moment
                  .utc(item?.delivery_date, 'YYYY-MM-DD HH:mm:ss')
                  .local()
                  .format('MMMM Do')}
              </Text>
              <Text style={[styles.text_asap, {marginLeft: 5}]}>
                {moment
                  .utc(item?.delivery_date, 'YYYY-MM-DD HH:mm:ss')
                  .local()
                  .format('hh:mm a')}
              </Text>
            </View>
          </View>
        </View>
        <View style={[styles.line, {marginVertical: 12}]} />
        {dishArr.length ? (
          dishArr.map((data, i) => {
            return (
              <View key={i}>
                <View style={styles.profileView}>
                  {data?.dishname?.dishimage?.length ? (
                    <ImageLoadView
                      source={{
                        uri: IMAGE_URL + data?.dishname?.dishimage[0]?.media,
                      }}
                      resizeMode="cover"
                      style={styles.dishImg}
                    />
                  ) : (
                    <Image
                      source={imagePath.placeholder}
                      resizeMode="cover"
                      style={styles.dishImg}
                    />
                  )}
                  <View style={styles.DishView}>
                    <Text numberOfLines={1} style={styles.dishType}>
                      {data?.dishname?.dish_name}
                    </Text>
                    <Text
                      style={[
                        styles.dishType,
                        {fontFamily: fonts.Montserrat_Medium},
                      ]}>
                      {`x${data?.quantity}`}
                    </Text>
                  </View>
                </View>
                {i != dishArr.length - 1 ? (
                  <View
                    style={[styles.line, {marginVertical: 7, marginLeft: 40}]}
                  />
                ) : (
                  <></>
                )}
              </View>
            );
          })
        ) : (
          <></>
        )}

        <View style={[styles.profileView, {marginVertical: 15}]}>
          <TouchableOpacity
            onPress={() => {
              props.navigation.navigate('OrderDetails', {
                orderData: item,
                methodOrderDetailCb: status => {
                  if (status) {
                    let tempArr = [...arrOrderPlaced];
                    if (index != -1) {
                      tempArr[index].order_status = 'canceled';
                      tempArr?.splice(index, 1);
                    }
                    setArrOrderPlaced(tempArr);
                  }
                },
              });
            }}
            activeOpacity={0.6}
            style={[
              styles.detailsButton,
              {
                borderColor: Colors.secondary.DARK_BLUE,
                marginRight: 7,
              },
            ]}>
            <Text style={styles.detailsText}>See order Details</Text>
          </TouchableOpacity>
          {item?.order_status == 'Delivered' ? (
            <TouchableOpacity
              onPress={() => {
                props.navigation.navigate('ReviewModalScreen', {
                  userDetail: item?.chefdetail,
                  order_id: item?.id,
                });
              }}
              activeOpacity={0.6}
              style={[
                styles.detailsButton,
                {
                  backgroundColor: Colors.primary.APP_COLOR,
                  borderColor: Colors.primary.APP_COLOR,
                },
              ]}>
              <Text style={[styles.detailsText, {color: Colors.primary.WHITE}]}>
                Leave a Review
              </Text>
            </TouchableOpacity>
          ) : item?.order_status != 'Delivered' &&
            item?.order_status != 'Reject' &&
            item?.order_status != 'canceled' ? (
            <TouchableOpacity
              onPress={() => {
                props.navigation.navigate('MapScreen', {
                  orderId: item?.id,
                });
              }}
              activeOpacity={0.6}
              style={[
                styles.detailsButton,
                {
                  backgroundColor: Colors.primary.APP_COLOR,
                  borderColor: Colors.primary.APP_COLOR,
                },
              ]}>
              <Text style={[styles.detailsText, {color: Colors.primary.WHITE}]}>
                Track Order
              </Text>
            </TouchableOpacity>
          ) : (
            <></>
          )}
        </View>
        {item?.order_status ? (
          <View
            style={[
              styles.orderStatusView,
              {
                backgroundColor: methodShowOrderStatus(item?.order_status)
                  ?.color,
              },
            ]}>
            <Text style={styles.orderStatusText}>
              {methodShowOrderStatus(item?.order_status)?.title}
            </Text>
          </View>
        ) : (
          <></>
        )}
      </View>
    );
  };
  // update status order ------
  const methodChangeOrderStatus = (id, status) => {
    let request = {
      order_id: id,
      order_status: status,
    };
    dispatch(orderStatusUpdateApi(request)).then(res => {
      if (res) {
        let tempArr = [...arrOrderPlaced];
        let OrderIdx = tempArr?.findIndex(item => item?.id == id);

        if (OrderIdx != -1) {
          if (status == 'Reject' || status == 'Delivered') {
            tempArr?.splice(OrderIdx, 1);
          } else {
            tempArr[OrderIdx].order_status = status;
          }
        }
        setArrOrderPlaced(tempArr);
      }
    });
  };

  const methodDiscountReqAction = (data, idx) => {
    dispatch(addDiscountReqApi(data)).then(res => {
      if (res) {
        let tempArr = [...arrOrderPlaced];
        tempArr?.splice(idx, 1);
        setArrOrderPlaced(tempArr);
      }
      setDiscountDetail('');
    });
  };
  const methodBasePrice = item => {
    let basePrice = Number(item?.dish_amount) - Number(item?.discount);
    return Number(basePrice).toFixed(2);
  };
  const orderReceiveRenderItem = ({item, index}) => {
    // console.log('item-------', item);

    let dishArr = item?.dishdetail || [];
    return item?.discount_request_status === 1 ? (
      <View>
        <DiscountRender
          item={item}
          onReject={res => {
            methodDiscountReqAction(res, index);
          }}
          onApprove={res => {
            let request = {
              res: res,
              idx: index,
            };
            setDiscountDetail(request);
            setDiscountModal(true);
          }}
          onCompleteTime={() => {
            let tempArr = [...arrOrderPlaced];
            tempArr?.splice(index, 1);
            setArrOrderPlaced(tempArr);
          }}
        />
      </View>
    ) : (
      <View style={styles.renderView}>
        <View style={[styles.profileView, {marginTop: 15}]}>
          <View>
            {item?.chefdetail?.profile_picture ? (
              <ImageLoadView
                source={{uri: IMAGE_URL + item?.chefdetail?.profile_picture}}
                resizeMode="cover"
                style={styles.profileImg}
              />
            ) : (
              <Image
                source={imagePath.userLogo}
                resizeMode="contain"
                style={styles.profileImg}
              />
            )}
            <View
              style={{
                ...styles.view_rate,
                display: item?.is_chef_rating ? 'flex' : 'none',
              }}>
              <Image
                source={imagePath.starImg}
                resizeMode="contain"
                style={styles.img_star}
              />
              <Text style={styles.text_rate}>
                {Number(item?.is_chef_rating).toFixed(1)}
              </Text>
            </View>
          </View>
          <View style={{flex: 1, marginHorizontal: 8}}>
            <View style={styles.view_flx}>
              <Text numberOfLines={2} style={[styles.userName, {flex: 1}]}>
                {item?.chefdetail?.name}
              </Text>
              <Text style={styles.text_price}>
                $
                {Number(
                  item?.chef_payable_amount ? item?.chef_payable_amount : 0,
                ).toFixed(2)}
              </Text>
            </View>

            {item?.orderscheduledetail && item?.order_status != 'Delivered' ? (
              <View style={[styles.view_asap, {marginTop: 5}]}>
                <Image
                  source={imagePath.iconTimer}
                  resizeMode="contain"
                  style={styles.img_asap}
                />
                <Text style={styles.text_asap}>
                  {moment(item?.orderscheduledetail?.order_date).format(
                    'MMMM Do',
                  )}
                </Text>
                <Text style={[styles.text_asap, {marginLeft: 5}]}>
                  {moment(
                    item?.orderscheduledetail?.start_time,
                    'HH:mm:ss',
                  ).format('hh:mm a')}{' '}
                  -{' '}
                </Text>
                <Text style={styles.text_asap}>
                  {moment(
                    item?.orderscheduledetail?.end_time,
                    'HH:mm:ss',
                  ).format('hh:mm a')}
                </Text>
              </View>
            ) : item?.is_asap ? (
              <></>
            ) : (
              // <View style={[styles.view_asap, {marginTop: 5}]}>
              //   <Image
              //     source={imagePath.iconTimer}
              //     resizeMode="contain"
              //     style={styles.img_asap}
              //   />
              //   <Text style={styles.text_asap}>ASAP</Text>
              // </View>
              <></>
            )}

            <View
              style={[
                styles.view_asap,
                {
                  marginTop: 5,
                  display:
                    item?.delivery_date && item?.order_status == 'Delivered'
                      ? 'flex'
                      : 'none',
                },
              ]}>
              <Image
                source={imagePath.iconTimer}
                resizeMode="contain"
                style={styles.img_asap}
              />
              <Text style={styles.text_asap}>
                {moment
                  .utc(item?.delivery_date, 'YYYY-MM-DD HH:mm:ss')
                  .local()
                  .format('MMMM Do')}
              </Text>
              <Text style={[styles.text_asap, {marginLeft: 5}]}>
                {moment
                  .utc(item?.delivery_date, 'YYYY-MM-DD HH:mm:ss')
                  .local()
                  .format('hh:mm a')}
              </Text>
            </View>
          </View>
        </View>
        <View style={[styles.line, {marginVertical: 12}]} />
        {dishArr.length ? (
          dishArr.map((data, i) => {
            return (
              <View key={i}>
                <View style={styles.profileView}>
                  {data?.dishname?.dishimage?.length ? (
                    <ImageLoadView
                      source={{
                        uri: IMAGE_URL + data?.dishname?.dishimage[0]?.media,
                      }}
                      resizeMode="cover"
                      style={styles.dishImg}
                    />
                  ) : (
                    <Image
                      source={imagePath.placeholder}
                      resizeMode="contain"
                      style={styles.dishImg}
                    />
                  )}
                  <View style={styles.DishView}>
                    <Text numberOfLines={1} style={styles.dishType}>
                      {data?.dishname?.dish_name}
                    </Text>
                    <Text
                      style={[
                        styles.dishType,
                        {fontFamily: fonts.Montserrat_Medium},
                      ]}>
                      {`x${data?.quantity}`}
                    </Text>
                  </View>
                </View>
                {i != dishArr.length - 1 ? (
                  <View
                    style={[styles.line, {marginVertical: 7, marginLeft: 40}]}
                  />
                ) : (
                  <></>
                )}
              </View>
            );
          })
        ) : (
          <></>
        )}

        <View style={[styles.view_order, {marginTop: 10}]}>
          <Text>Food Ordered</Text>
          <Text>${methodBasePrice(item)}</Text>
        </View>
        <View style={styles.view_order}>
          <Text>Service Fee</Text>
          <Text>
            {`(-$${Number(
              methodBasePrice(item) - Number(item?.chef_payable_amount),
            ).toFixed(2)})`}
          </Text>
        </View>
        <View style={styles.view_order}>
          <Text style={styles.text_cost}>Total Cost</Text>
          <Text style={styles.text_cost}>
            ${Number(item?.chef_payable_amount).toFixed(2)}
          </Text>
        </View>
        {item?.order_status == 'pending' ? (
          <View style={styles.view_row}>
            <TouchableOpacity
              onPress={() => {
                methodChangeOrderStatus(item?.id, 'Reject');
              }}
              activeOpacity={0.6}
              style={styles.detailsReject}>
              <Text style={[styles.detailsText, {color: Colors.primary.WHITE}]}>
                Reject
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                methodChangeOrderStatus(item?.id, 'Accept');
              }}
              activeOpacity={0.6}
              style={[
                styles.detailsReject,
                {
                  backgroundColor: Colors.primary.APP_COLOR,
                },
              ]}>
              <Text style={[styles.detailsText, {color: Colors.primary.WHITE}]}>
                Accept
              </Text>
            </TouchableOpacity>
          </View>
        ) : item?.order_status == 'Accept' ? (
          <TouchableOpacity
            onPress={() => {
              methodChangeOrderStatus(item?.id, 'Preparing');
            }}
            activeOpacity={0.6}
            style={[
              styles.detailsReject,
              {
                backgroundColor: Colors.primary.APP_COLOR,
                width: '100%',
                marginBottom: 10,
                marginTop: 15,
              },
            ]}>
            <Text style={[styles.detailsText, {color: Colors.primary.WHITE}]}>
              Food is Being Prepared
            </Text>
          </TouchableOpacity>
        ) : item?.order_status == 'Preparing' ? (
          <TouchableOpacity
            onPress={() => {
              methodChangeOrderStatus(item?.id, 'Ready');
            }}
            activeOpacity={0.6}
            style={[
              styles.detailsReject,
              {
                backgroundColor: Colors.primary.APP_COLOR,
                width: '100%',
                marginBottom: 10,
                marginTop: 15,
              },
            ]}>
            <Text style={[styles.detailsText, {color: Colors.primary.WHITE}]}>
              Ready for Pickup
            </Text>
          </TouchableOpacity>
        ) : item?.order_status == 'Ready' ? (
          <TouchableOpacity
            onPress={() => {
              methodChangeOrderStatus(item?.id, 'Delivered');
            }}
            activeOpacity={0.6}
            style={[
              styles.detailsReject,
              {
                backgroundColor: Colors.primary.APP_COLOR,
                width: '100%',
                marginBottom: 10,
                marginTop: 15,
              },
            ]}>
            <Text style={[styles.detailsText, {color: Colors.primary.WHITE}]}>
              Order Picked Up
            </Text>
          </TouchableOpacity>
        ) : item?.order_status == 'Delivered' ? (
          <View
            style={[
              styles.detailsReject,
              {
                backgroundColor: Colors.primary.APP_COLOR,
                width: '100%',
                marginBottom: 10,
                marginTop: 15,
              },
            ]}>
            <Text style={[styles.detailsText, {color: Colors.primary.WHITE}]}>
              Picked Up
            </Text>
          </View>
        ) : item?.order_status == 'Rejected' ? (
          <View
            style={[
              styles.detailsReject,
              {
                backgroundColor: Colors.primary.APP_COLOR,
                width: '100%',
                marginBottom: 10,
                marginTop: 15,
              },
            ]}>
            <Text style={[styles.detailsText, {color: Colors.primary.WHITE}]}>
              Rejected
            </Text>
          </View>
        ) : (
          <></>
        )}
      </View>
    );
  };

  const emptyComponent = () => {
    return (
      !isLoading && (
        <View style={styles.view_empty}>
          <Text style={styles.text_empty}>No orders found</Text>
        </View>
      )
    );
  };

  const methodSearchKey = text => {
    setSearchDish(text);
    if (text == ' ') {
      return;
    }
    if (searchTime) {
      clearTimeout(searchTime);
    }
    searchTime = setTimeout(() => {
      setIsLoading(true);
      setCurrentPage(1);
      methodGetOrderList(1, select, tabType, text);
    }, 1000);
  };

  const methodClearSearch = () => {
    setIsLoading(true);
    setSearchDish('');
    setCurrentPage(1);
    methodGetOrderList(1, select, tabType, '');
    Keyboard.dismiss();
  };
  return (
    <View style={styles.container}>
      {searchEnable && (
        <Animated.View style={{height: searchHeight, overflow: 'hidden'}}>
          <View style={styles.searchView}>
            <TextInput
              placeholder="Search..."
              placeholderTextColor={Colors.primary.GREY}
              style={styles.text_search}
              value={searchDish}
              onChangeText={text => {
                if (text?.length == 1) {
                  text = text?.trim();
                }
                methodSearchKey(text);
              }}
            />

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
          </View>
        </Animated.View>
      )}

      {userIsChef ? (
        <TabButtonView tabType={tabType} setTabType={methodChangeTab} />
      ) : (
        <></>
      )}
      <BookingType
        select={select}
        methodChangeBooking={methodChangeBookingType}
      />
      {tabType == 'Placed' ? (
        <FlatList
          data={arrOrderPlaced}
          renderItem={orderRenderItem}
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
          onEndReachedThreshold={0.5}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      ) : (
        <FlatList
          data={arrOrderPlaced}
          renderItem={orderReceiveRenderItem}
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
          onEndReachedThreshold={0.5}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}
      <DiscountAmountModal
        visible={discountModal}
        onCancel={() => {
          setDiscountModal(false);
        }}
        data={discountDetail?.res}
        onSubmit={res => {
          setDiscountModal(false);
          methodDiscountReqAction(res, discountDetail?.idx);
        }}
      />
    </View>
  );
};

export default Orders;
