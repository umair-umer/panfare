import {
  View,
  Text,
  FlatList,
  Image,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import imagePath from '../../../theme/imagePath';
import styles from './styles';
import {getNotchHeight} from '../../../utils/helper';
import fonts from '../../../theme/fonts';
import Colors from '../../../theme/colors';
import AppButton from '../../../component/commonButton';
import ImageLoadView from '../../../utils/imageLoadView';
import {IMAGE_URL} from '../../../appRedux/apis/commonValue';
import moment from 'moment';
import {useDispatch} from 'react-redux';
import {cancelOrderReqApi} from '../../../appRedux/actions/dishSessionAction';
import {AppConstant} from '../../../constants/appconstant';
import CustomAlert from '../../../component/CustomAlert';

const OrderDetails = props => {
  const dispatch = useDispatch();
  const {orderData, methodOrderDetailCb} = props?.route?.params
    ? props?.route?.params
    : false;
  const [orderDetail, setOrderDetail] = useState(orderData);
  const [alertVisible, setAlertVisible] = useState(false);
  // console.log('orderDetail-----', orderDetail);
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

  const methodOrderCancel = () => {
    let request = {
      order_id: orderDetail?.id,
    };
    dispatch(cancelOrderReqApi(request)).then(res => {
      // console.log('res============>>>>', res);
      if (res && res?.status) {
        let tempDetail = {...orderDetail};
        tempDetail.order_status = 'canceled';
        setOrderDetail(tempDetail);
        if (methodOrderDetailCb) {
          methodOrderDetailCb(true);
        }
      }
    });
  };

  const methodDayCanceled = () => {
    const orderDate = new Date(orderData?.created_at);

    // Get the current date
    const today = new Date();
    // Calculate the difference in time (in milliseconds)
    let diffTime = today - orderDate;

    // Convert the time difference from milliseconds to days
    let diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    let dayOfPolicy =
      Number(orderData?.chefdetail?.refund_policy) - Number(diffDays);
    return dayOfPolicy > 0 ? dayOfPolicy?.toString() : '0';
  };

  return (
    <View style={styles.container}>
      {orderDetail ? (
        <>
          <View style={[styles.view_header, {marginTop: getNotchHeight()}]}>
            <View style={styles.view_back}>
              <TouchableOpacity
                activeOpacity={0.6}
                onPress={() => {
                  props.navigation.goBack();
                }}>
                <Image
                  source={imagePath.backIcon}
                  resizeMode="contain"
                  style={styles.img_back}
                />
              </TouchableOpacity>
              <View style={{flex: 1}}>
                <Text style={styles.text_title}>Order Details</Text>
              </View>
            </View>
            <View
              style={[
                styles.view_status,
                {
                  backgroundColor: methodShowOrderStatus(
                    orderDetail?.order_status,
                  )?.color,
                },
              ]}>
              <Text style={styles.text_status}>
                {methodShowOrderStatus(orderDetail?.order_status)?.title}
              </Text>
            </View>
          </View>
          <ScrollView>
            <View style={styles.view_row}>
              <View>
                {orderDetail?.chefdetail?.profile_picture ? (
                  <ImageLoadView
                    source={{
                      uri: IMAGE_URL + orderDetail?.chefdetail?.profile_picture,
                    }}
                    resizeMode="cover"
                    style={styles.img_user}
                  />
                ) : (
                  <Image source={imagePath.userLogo} style={styles.img_user} />
                )}
                <View
                  style={{
                    ...styles.view_rate,
                    display: orderDetail?.is_chef_rating ? 'flex' : 'none',
                  }}>
                  <Image
                    source={imagePath.starImg}
                    resizeMode="contain"
                    style={styles.img_star}
                  />
                  <Text style={styles.text_rate}>
                    {Number(orderDetail?.is_chef_rating).toFixed(1)}
                  </Text>
                </View>
              </View>
              <View style={{flex: 1, marginHorizontal: 10}}>
                <Text style={styles.text_name}>
                  {orderDetail?.chefdetail?.name}
                </Text>
                <View>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    <View style={{flexDirection: 'row', marginVertical: 5}}>
                      {orderDetail?.chefdetail?.chefcauisine?.length ? (
                        orderDetail?.chefdetail?.chefcauisine.map((data, i) => {
                          return (
                            <View key={i} style={styles.mapView}>
                              {i != 0 ? (
                                <Text style={styles.text_uniCode}>
                                  {'\u2B24'}
                                </Text>
                              ) : (
                                <></>
                              )}
                              <Text style={styles.titleCuisine}>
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
                <View
                  style={[
                    styles.view_time,
                    {
                      marginHorizontal: 1,
                      display:
                        orderDetail?.delivery_date &&
                        orderDetail?.order_status == 'Delivered'
                          ? 'flex'
                          : 'none',
                    },
                  ]}>
                  <Image
                    source={imagePath.iconTimer}
                    style={styles.img_timer}
                    resizeMode="contain"
                  />
                  <Text style={[styles.text_time, {marginHorizontal: 5}]}>
                    {moment
                      .utc(orderDetail?.delivery_date, 'YYYY-MM-DD HH:mm:ss')
                      .local()
                      .format('MMMM Do')}
                  </Text>
                  <Text style={styles.text_time}>
                    {moment
                      .utc(orderDetail?.delivery_date, 'YYYY-MM-DD HH:mm:ss')
                      .local()
                      .format('hh:mma')}
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.view_border} />
            <View style={{marginTop: 10}}>
              {orderDetail?.dishdetail.length ? (
                orderDetail?.dishdetail.map((data, i) => {
                  return (
                    <View key={i}>
                      <View style={styles.profileView}>
                        {data?.dishname?.dishimage?.length ? (
                          <ImageLoadView
                            source={{
                              uri:
                                IMAGE_URL + data?.dishname?.dishimage[0]?.media,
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
                      {i != orderDetail?.dishdetail?.length - 1 ? (
                        <View style={styles.line} />
                      ) : (
                        <></>
                      )}
                    </View>
                  );
                })
              ) : (
                <></>
              )}
            </View>
            <View style={styles.view_border} />

            {orderDetail?.orderscheduledetail ? (
              <>
                <Text style={styles.text_heading}>Scheduled On</Text>
                <View style={styles.view_time}>
                  <Image
                    source={imagePath.iconTimer}
                    style={styles.img_timer}
                    resizeMode="contain"
                  />
                  <Text style={[styles.text_time, {marginHorizontal: 10}]}>
                    {moment(
                      orderDetail?.orderscheduledetail?.order_date,
                    ).format('MMMM Do')}
                  </Text>
                  <Text style={styles.text_time}>
                    {moment(
                      orderDetail?.orderscheduledetail?.start_time,
                      'HH:mm:ss',
                    ).format('hh:mma') +
                      ' - ' +
                      moment(
                        orderDetail?.orderscheduledetail?.end_time,
                        'HH:mm:ss',
                      ).format('hh:mma')}
                  </Text>
                </View>
                <View style={styles.view_border} />
              </>
            ) : (
              <></>
            )}

            <Text style={[styles.text_heading, {marginBottom: 15}]}>
              Payment Details
            </Text>
            <View style={styles.view_price}>
              <Text style={styles.text_order}>Food Ordered</Text>
              <Text style={styles.text_order}>
                ${Number(orderDetail?.dish_amount).toFixed(2)}
              </Text>
            </View>
            <View style={styles.view_price}>
              <Text style={styles.text_order}>Additional Taxes</Text>
              <Text style={styles.text_order}>
                ${Number(orderDetail?.service_tax).toFixed(2)}
              </Text>
            </View>
            {orderDetail?.discount ? (
              <View style={styles.view_price}>
                <Text
                  style={[
                    styles.text_order,
                    {color: Colors.secondary.DARK_MINT},
                  ]}>
                  Discount
                </Text>
                <Text
                  style={[
                    styles.text_order,
                    {color: Colors.secondary.DARK_MINT},
                  ]}>
                  -${Number(orderDetail?.discount)?.toFixed(2)}
                </Text>
              </View>
            ) : (
              <></>
            )}
            <View style={styles.view_price}>
              <Text style={styles.text_total}>Total Cost</Text>
              <Text style={styles.text_total}>
                ${Number(orderDetail?.total_amount).toFixed(2)}
              </Text>
            </View>
            {orderDetail?.order_status != 'Reject' &&
            orderDetail?.order_status != 'canceled' ? (
              <AppButton
                onPress={() => {
                  if (orderDetail?.order_status == 'Delivered') {
                    props.navigation.navigate('ReviewModalScreen', {
                      userDetail: orderDetail?.chefdetail,
                      order_id: orderDetail?.id,
                    });
                  } else {
                    props.navigation.navigate('MapScreen', {
                      orderId: orderDetail?.id,
                    });
                  }
                }}
                title={
                  orderDetail?.order_status == 'Delivered'
                    ? 'Leave a Review'
                    : 'Track Order'
                }
                marginTop={30}
                marginBottom={20}
                width={'90%'}
                height={50}
              />
            ) : (
              <></>
            )}

            {orderDetail?.orderscheduledetail &&
            (orderDetail?.order_status == 'pending' ||
              orderDetail?.order_status == 'Accept' ||
              orderDetail?.order_status == 'Preparing') ? (
              <>
                <AppButton
                  onPress={() => {
                    if (Number(methodDayCanceled()) > 0) {
                      methodOrderCancel();
                    } else {
                      setAlertVisible(true);
                      // Alert.alert(
                      //   AppConstant.appName,
                      //   'The refund window for this order has closed, and no refunds can be issued. Would you still like to proceed with canceling the order?',
                      //   [
                      //     {
                      //       text: 'Cancel',
                      //       onPress: () => console.log('Cancel Pressed'),
                      //       style: 'cancel',
                      //     },
                      //     {text: 'OK', onPress: () => methodOrderCancel()},
                      //   ],
                      // );
                    }
                  }}
                  title={'Cancel Order'}
                  marginBottom={30}
                  width={'90%'}
                  height={50}
                />
                <View style={styles.view_cancel}>
                  <Text
                    style={[
                      styles.text_policy,
                      {fontFamily: fonts.Montserrat_SemiBold, marginBottom: 3},
                    ]}>
                    Cancellation Policy :
                  </Text>
                  <Text style={styles.text_policy}>
                    {`A full refund is available for cancellations made before ${methodDayCanceled()} days of the order date.`}
                  </Text>
                </View>
              </>
            ) : (
              <></>
            )}
          </ScrollView>
        </>
      ) : (
        <></>
      )}
      <CustomAlert
        visible={alertVisible}
        message="The refund window for this order has closed, and no refunds can be issued. Would you still like to proceed with canceling the order?"
        onCancel={() => setAlertVisible(false)}
        onConfirm={() => {
          setAlertVisible(false);
          methodOrderCancel();
        }}
        confirmText="OK"
        cancelText="Cancel"
        showCancel={true}
      />
    </View>
  );
};

export default OrderDetails;
