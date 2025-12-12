import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  Alert,
  Keyboard,
  ScrollView,
  Dimensions,
  RefreshControl,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import AppHeader from '../../../navigation/appHeader';
import imagePath from '../../../theme/imagePath';
import styles from './styles';
import AppButton from '../../../component/commonButton';
import {useDispatch, useSelector} from 'react-redux';
import {
  addCartMyDishApi,
  askToDiscountApi,
  cartDeleteAllItem,
  cartItemListApi,
  confirmOrderApi,
  getPaymentKeyApi,
  sendToDishReducer,
} from '../../../appRedux/actions/dishSessionAction';
import ImageLoadView from '../../../utils/imageLoadView';
import {
  IMAGE_URL,
  JSON_HEADER,
  STRIPE_DEBUG_KEY,
  STRIPE_LIVE_KEY,
  kSorryError,
} from '../../../appRedux/apis/commonValue';
import {
  loadingButton,
  loadingShow,
} from '../../../appRedux/actions/loadingAction';
import {StripeProvider, usePaymentSheet} from '@stripe/stripe-react-native';
import {showToastMessage} from '../../../utils/Toast';
import {post} from '../../../appRedux/apis/apiHelper';
import {HOME_PAGE_API} from '../../../appRedux/apis/endpoints';
import {methodSecurityDecoded} from '../../../utils/helper';
import {
  CART_COUNT_TYPE,
  CHEF_ID_TYPE,
} from '../../../appRedux/constants/dishSessionType';
import moment from 'moment';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import CustomAlert from '../../../component/CustomAlert';

const Checkout = props => {
  const dispatch = useDispatch();
  const loaderShow = useSelector(state => state.loading.show);
  const loaderButton = useSelector(state => state.loading.loadButton);
  const {whereFrom} = props?.route?.params ? props?.route?.params : false;
  //stripe work---------------------
  const {initPaymentSheet, presentPaymentSheet} = usePaymentSheet();
  let paymentIntentId = '';
  let orderId = '';
  const [discountReqSend, setDiscountReqSend] = useState({});
  const [cartItem, setCartItem] = useState([]);
  const [isaSap, setIsaSap] = useState(0);
  const [isLoadingAddCart, setIsLoadingAddCart] = useState(false);
  const [foodOrderedPrice, setFoodOrderedPrice] = useState(0);
  const [additionalTaxPercentage, setAdditionalTaxPercentage] = useState(0);
  const [scheduleData, setScheduleData] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [alertVisible, setAlertVisible] = useState(false);

  useEffect(() => {
    AppHeader({
      ...props,
      leftIcon: true,
      leftImage: imagePath.backIcon,
      headerTitle: true,
      Title: 'Checkout',
      leftClick: () => {
        props.navigation.goBack();
      },
    });
    dispatch(loadingShow(true));
    methodCartItemDetail();
    return () => {
      paymentIntentId = '';
      orderId = '';
    };
  }, []);

  const calculateDiscount = () => {
    return discountReqSend?.discount_request_status == 2
      ? discountReqSend?.discount_amount
      : 0;
  };
  const discountAmount = calculateDiscount();

  const calculateAdditionalTax = () => {
    return (
      ((foodOrderedPrice - discountAmount) * additionalTaxPercentage) / 100
    );
  };

  const additionalTax = calculateAdditionalTax();
  const totalCost = foodOrderedPrice - discountAmount + additionalTax;

  const addStripAmount = () => {
    // Calculate the Stripe fee based on the total cost
    // console.log('totalCost----',totalCost);
    const stripeFee = (totalCost + 0.3) / 0.971;

    // Round the fee to 2 decimal places
    const roundedFee = Math.round(stripeFee * 100) / 100;

    // Log the calculated fee for debugging
    // console.log('Stripe fee:', roundedFee);

    // Return the total cost including the Stripe fee
    return roundedFee;
  };

  const totalPrice = addStripAmount();

  const manageAdditionalTaxWithStripFee = () => {
    let taxAmount = totalPrice - totalCost;
    return Number(additionalTax + taxAmount)?.toFixed(2);
  };

  const methodCartItemDetail = () => {
    dispatch(cartItemListApi()).then(res => {
      if (res) {
        setCartItem(res?.data);
        let totalFoodPrice = 0;
        res?.data.forEach(item => {
          totalFoodPrice += item?.dishdetail?.price * item?.quantity;
        });
        setFoodOrderedPrice(totalFoodPrice);
        setDiscountReqSend(res?.discount);
        setAdditionalTaxPercentage(res?.additional_tax);
      }
      setRefreshing(false);
    });
  };

  const methodAddItemInCart = (id, type, chefId, check) => {
    if (isLoadingAddCart) {
      return;
    }
    setIsLoadingAddCart(true);
    let request = {
      dish_id: id,
      quantity: 1,
      type: type,
      chef_id: chefId,
    };
    dispatch(addCartMyDishApi(request)).then(res => {
      if (res) {
        let tempArr = [...cartItem];
        let dishIdx = tempArr?.findIndex(item => item?.dish_id == id);
        if (dishIdx != -1) {
          if (check == 'remove') {
            tempArr?.splice(dishIdx, 1);
          } else {
            tempArr[dishIdx].quantity = res?.data?.quantity;
          }
        }
        setCartItem(tempArr);
        // update perv item count -----------
        if (props?.route?.params?.methodCallBack) {
          props?.route?.params?.methodCallBack(res?.data, id);
        }

        // show price detail ---------
        let totalFoodPrice = 0;
        tempArr.forEach(item => {
          totalFoodPrice += item?.dishdetail?.price * item?.quantity;
        });
        setFoodOrderedPrice(totalFoodPrice);
      }
      setIsLoadingAddCart(false);
    });
  };

  const methodGetIntentKey = async () => {
    const transformedData = cartItem.map(item => ({
      dish_id: item.dish_id,
      price: item.dishdetail.price,
      quantity: item.quantity,
    }));
    const chefIds = cartItem.map(item => item.chef_id);
    const uniqueChefIds = [...new Set(chefIds)];

    if (uniqueChefIds?.length > 1) {
      showToastMessage(kSorryError);
      dispatch(loadingButton(false));
      return;
    }
    // console.log('totalPrice------------', totalPrice);
    let request = {
      dish: JSON.stringify(transformedData),
      chef_id: uniqueChefIds[0],
      dish_amount: foodOrderedPrice?.toFixed(2),
      service_tax: manageAdditionalTaxWithStripFee(),
      total_amount: totalPrice,
      discount: discountAmount,
      order_date: scheduleData?.order_date ? scheduleData?.order_date : '',
      day: scheduleData?.day ? scheduleData?.day : '',
      start_time: scheduleData?.start_time
        ? moment(scheduleData?.start_time, 'hh:mm a').format('HH:mm')
        : '',
      end_time: scheduleData?.end_time
        ? moment(scheduleData?.end_time, 'hh:mm a').format('HH:mm')
        : '',
      orderschedule:
        scheduleData?.orderschedule == 1 ? scheduleData?.orderschedule : 0,
      is_asap: scheduleData?.orderschedule == 1 ? 0 : isaSap,
    };
    // console.log('request=========', request);
    const response = await post({
      url: HOME_PAGE_API?.create_payment_intent,
      data: JSON.stringify(request),
      header: JSON_HEADER,
    });
    const json = await response;
    if (!response?.status) {
      dispatch(loadingButton(false));
      showToastMessage(response?.message);
      return false;
    }
    var customer = json?.data?.customer;
    var paymentIntent = json?.data?.paymentIntent;
    var ephemeralKey = json?.data?.ephemeralKey;
    // setPaymentIntentId(json?.data?.paymentIntent_id);
    // setOrderId(json?.data?.order_id);
    paymentIntentId = json?.data?.paymentIntent_id;
    orderId = json?.data?.order_id;
    return {
      paymentIntent,
      ephemeralKey,
      customer,
    };
  };

  const initializePaymentSheet = async () => {
    const {paymentIntent, ephemeralKey, customer} = await methodGetIntentKey();
    const {error} = await initPaymentSheet({
      merchantDisplayName: 'Pandeux',
      customerId: customer,
      customerEphemeralKeySecret: ephemeralKey,
      paymentIntentClientSecret: paymentIntent,
      returnURL: 'Pandeux://stripe-redirect',
      allowsDelayedPaymentMethods: true,
    });
    // console.log('error===========================',error);
    if (!error) {
      openPaymentSheet();
    } else {
      dispatch(loadingButton(false));
    }
  };
  const openPaymentSheet = async () => {
    Keyboard.dismiss();
    const {error} = await presentPaymentSheet();
    // console.log("Payment sheet error-=-=-=-=-=-=-=>", error);
    if (error) {
      dispatch(loadingButton(false));
    } else {
      methodConfirmOrderPaymentApi();
    }
  };
  const methodConfirmOrderPaymentApi = () => {
    let request = {
      order_id: orderId,
      payment_intent_id: paymentIntentId,
    };
    dispatch(confirmOrderApi(request)).then(res => {
      dispatch(loadingButton(false));
      // console.log('res------order---confirm', res);
      if (res) {
        dispatch(sendToDishReducer(CART_COUNT_TYPE, 0));
        setTimeout(() => {
          props.navigation.popToTop();
        }, 500);
      }
    });
  };

  const methodAskToDiscount = () => {
    if (!cartItem?.length) {
      showToastMessage(kSorryError);
      return;
    }
    let data = {
      cart_number: cartItem[0]?.cart_number,
      total_amount: totalPrice,
      sub_total: foodOrderedPrice?.toFixed(2),
      chef_id: cartItem[0]?.chef_id,
    };
    dispatch(askToDiscountApi(data)).then(res => {
      if (res && res?.status) {
        let tempObj = {...discountReqSend};
        tempObj.discount_request_status = 1;
        setDiscountReqSend(tempObj);
      }
    });
  };

  const methodDeleteAllCartItem = () => {
    setAlertVisible(true);
    // let request = {
    //   cart_number: cartItem[0]?.cart_number,
    // };
    // Alert.alert(
    //   '',
    //   'You cannot add or remove items from the cart because discount requested on this cart',
    //   [
    //     {
    //       text: 'Cancel',
    //       onPress: () => {},
    //     },
    //     {
    //       text: 'Delete cart item',
    //       onPress: () =>
    //         dispatch(cartDeleteAllItem(request)).then(res => {
    //           if (res) {
    //             if (props?.route?.params?.methodCallBack) {
    //               props?.route?.params?.methodCallBack('cartDelete');
    //             }
    //             props.navigation.goBack();
    //           }
    //         }),
    //     },
    //   ],
    // );
  };
  const orderRenderItem = ({item, id}) => {
    return (
      <View style={styles.renderView}>
        {item?.dishdetail?.dishimage?.length ? (
          <ImageLoadView
            source={{uri: IMAGE_URL + item?.dishdetail?.dishimage[0]?.media}}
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
        <View style={{marginLeft: 8, flex: 1, alignSelf: 'center'}}>
          <Text numberOfLines={2} style={styles.dishName}>
            {item?.dishdetail?.dish_name}
          </Text>
          <Text style={styles.priceText}>${item?.dishdetail?.price}</Text>
        </View>
        <View style={styles.addView}>
          <TouchableOpacity
            onPress={() => {
              if (
                discountReqSend?.discount_request_status != 0 &&
                discountReqSend?.discount_request_status != undefined
              ) {
                methodDeleteAllCartItem();
                return;
              }
              if (item?.quantity == 1) {
                Alert.alert('', 'Are you sure you want to remove this item ?', [
                  {
                    text: 'Cancel',
                    onPress: () => {},
                  },
                  {
                    text: 'OK',
                    onPress: () =>
                      methodAddItemInCart(
                        item?.dish_id,
                        'decrease',
                        item?.chef_id,
                        'remove',
                      ),
                  },
                ]);
              } else {
                methodAddItemInCart(item?.dish_id, 'decrease', item?.chef_id);
              }
            }}
            activeOpacity={0.6}>
            <Text style={[styles.signText, {marginBottom: 2}]}>-</Text>
          </TouchableOpacity>
          <Text style={styles.numberText}>{item?.quantity}</Text>
          <TouchableOpacity
            onPress={() => {
              if (
                discountReqSend?.discount_request_status != 0 &&
                discountReqSend?.discount_request_status != undefined
              ) {
                methodDeleteAllCartItem();
                return;
              }
              methodAddItemInCart(item?.dish_id, 'increase', item?.chef_id);
            }}
            activeOpacity={0.6}>
            <Text style={styles.signText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  const onRefresh = () => {
    setRefreshing(true);
    methodCartItemDetail();
  };
  return (
    <View
      pointerEvents={loaderButton ? 'none' : 'auto'}
      style={styles.container}>
      <StripeProvider
        publishableKey={methodSecurityDecoded(STRIPE_DEBUG_KEY)}
        // publishableKey={methodSecurityDecoded(STRIPE_LIVE_KEY)}
        urlScheme={'Pandeux://stripe-redirect'}>
        {cartItem?.length ? (
          <ScrollView
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }>
            <FlatList
              data={cartItem}
              renderItem={orderRenderItem}
              keyExtractor={(item, index) => index.toString()}
              showsVerticalScrollIndicator={false}
              style={{
                marginTop: 10,
                minHeight: Dimensions.get('window').height / 3.5,
              }}
            />
            <TouchableOpacity
              onPress={() => {
                dispatch(sendToDishReducer(CHEF_ID_TYPE, cartItem[0]?.chef_id));
                if (whereFrom == 'Notification') {
                  props.navigation.navigate('ProductDetails', {
                    chefDetail: {id: cartItem[0]?.chef_id},
                    WhereFrom: 'CheckOut',
                  });
                } else {
                  props.navigation.goBack();
                }
              }}
              activeOpacity={0.6}
              style={styles.addButton}>
              <Text style={styles.addText}>+Add more Items</Text>
            </TouchableOpacity>

            <Text style={styles.paymentText}>Payment Details</Text>
            <View style={styles.commonView}>
              <Text style={styles.commonText}>Food Ordered</Text>
              <Text style={styles.commonText}>
                ${Number(foodOrderedPrice).toFixed(2)}
              </Text>
            </View>
            {additionalTax ? (
              <View style={styles.commonView}>
                <Text style={styles.commonText}>Additional Taxes</Text>
                <Text style={styles.commonText}>
                  {/* ${Number(additionalTax).toFixed(2)} */}$
                  {manageAdditionalTaxWithStripFee()}
                </Text>
              </View>
            ) : null}
            {discountReqSend?.discount_request_status == 2 &&
            discountReqSend?.discount_amount ? (
              <View style={styles.commonView}>
                <Text
                  style={[
                    styles.commonText,
                    {color: Colors.secondary.DARK_MINT},
                  ]}>
                  Discount
                </Text>
                <Text
                  style={[
                    styles.commonText,
                    {color: Colors.secondary.DARK_MINT},
                  ]}>
                  -${Number(discountReqSend?.discount_amount)?.toFixed(2)}
                </Text>
              </View>
            ) : null}
            <View style={styles.commonView}>
              <Text style={styles.totalText}>Total Cost</Text>
              <Text style={styles.totalText}>
                {/* ${Number(totalCost).toFixed(2)} */}${totalPrice}
              </Text>
            </View>
            {scheduleData?.orderschedule == 1 ? (
              <>
                <Text style={styles.text_heading}>Scheduled On</Text>
                <View style={styles.view_time}>
                  <Image
                    source={imagePath.iconTimer}
                    style={styles.img_timer}
                    resizeMode="contain"
                  />
                  <Text style={[styles.text_time, {marginHorizontal: 10}]}>
                    {moment(scheduleData?.order_date).format('MMMM Do')}
                  </Text>
                  <Text style={styles.text_time}>
                    {moment(scheduleData?.start_time, 'hh:mm a').format(
                      'hh:mma',
                    ) +
                      ' - ' +
                      moment(scheduleData?.end_time, 'hh:mm a').format(
                        'hh:mma',
                      )}
                  </Text>
                </View>
                <View style={styles.view_border} />
              </>
            ) : (
              <View />
              // <View style={styles.view_asap}>
              //   <Text style={styles.asapText}>Asap</Text>
              //   <TouchableOpacity
              //     activeOpacity={0.6}
              //     onPress={() => {
              //       setIsaSap(isaSap == 0 ? 1 : 0);
              //     }}>
              //     <Image
              //       source={
              //         isaSap == 1 ? imagePath.togle_on : imagePath.togle_off
              //       }
              //       resizeMode="contain"
              //       style={styles.toggle_img}
              //     />
              //   </TouchableOpacity>
              // </View>
            )}

            <TouchableOpacity
              onPress={() => {
                if (
                  discountReqSend?.discount_request_status == 0 ||
                  !discountReqSend
                ) {
                  methodAskToDiscount();
                }
              }}
              activeOpacity={0.6}
              style={[
                styles.discountButton,
                {
                  opacity:
                    discountReqSend?.discount_request_status == 0 ||
                    !discountReqSend
                      ? 1
                      : 0.4,
                },
              ]}>
              <Image
                source={imagePath.discount}
                resizeMode="contain"
                style={styles.discountImg}
              />
              <Text style={styles.discountText}>
                {discountReqSend?.discount_request_status == 1
                  ? 'Discount requested'
                  : 'Ask for Discount'}
              </Text>
            </TouchableOpacity>

            {/* {discountReqSend?.discount_request_status == 0 ||
            !discountReqSend ? (
              <TouchableOpacity
                onPress={() => {
                  methodAskToDiscount();
                }}
                activeOpacity={0.6}
                style={styles.discountButton}>
                <Image
                  source={imagePath.discount}
                  resizeMode="contain"
                  style={styles.discountImg}
                />
                <Text style={styles.discountText}>Ask for Discount</Text>
              </TouchableOpacity>
            ) : discountReqSend?.discount_request_status == 1 ||
              discountReqSend?.discount_request_status == 3 ? (
              <View
                style={[
                  styles.discountButton,
                  {
                    borderColor:
                      discountReqSend?.discount_request_status == 3
                        ? Colors.secondary.RED_MINT
                        : Colors.secondary.DARK_BLUE,
                  },
                ]}>
                <Text
                  style={[
                    styles.discountText,
                    {
                      color:
                        discountReqSend?.discount_request_status == 3
                          ? Colors.secondary.RED_MINT
                          : Colors.secondary.DARK_BLUE,
                    },
                  ]}>
                  {discountReqSend?.discount_request_status == 1 ? (
                    `Discount request sent \n wait for few min.`
                  ) : discountReqSend?.discount_request_status == 3 ? (
                    'Discount request is rejected'
                  ) : (
                    <></>
                  )}
                </Text>
              </View>
            ) : (
              <View style={{height: 20}} />
            )} */}
            {scheduleData ? (
              <View style={styles.view_cancel}>
                <Text
                  style={[
                    styles.text_policy,
                    {fontFamily: fonts.Montserrat_SemiBold, marginBottom: 3},
                  ]}>
                  Cancellation Policy :
                </Text>
                <Text style={styles.text_policy}>
                  {`A full refund is available for cancellations made before ${
                    cartItem?.length && cartItem[0]?.chefdetail?.refund_policy
                      ? cartItem[0]?.chefdetail?.refund_policy
                      : '0'
                  } days of the order date.`}
                </Text>
              </View>
            ) : (
              <></>
            )}
            <AppButton
              title={
                discountReqSend?.discount_request_status == 1
                  ? 'Go back'
                  : 'Order ASAP'
              }
              width={'90%'}
              onPress={() => {
                if (discountReqSend?.discount_request_status == 1) {
                  props.navigation.goBack();
                } else {
                  dispatch(loadingButton(true));
                  initializePaymentSheet();
                }
              }}
              isLoading={loaderButton}
              marginBottom={20}
            />

            {discountReqSend?.discount_request_status != 1 ? (
              <TouchableOpacity
                onPress={() => {
                  const chefIds = cartItem.map(item => item.chef_id);
                  const uniqueChefIds = [...new Set(chefIds)];
                  if (uniqueChefIds?.length) {
                    props.navigation.navigate('OrderSchedule', {
                      chefId: uniqueChefIds[0],
                      scheduleData: scheduleData,
                      methodCb: res => {
                        if (res) {
                          setScheduleData(res);
                        }
                      },
                    });
                  }
                }}
                activeOpacity={0.6}
                style={styles.scheduleButton}>
                <Text style={styles.scheduleText}>
                  {scheduleData ? 'Update schedule Order' : 'Schedule Order'}
                </Text>
              </TouchableOpacity>
            ) : (
              <></>
            )}
          </ScrollView>
        ) : (
          <View style={styles.view_empty}>
            <Text style={styles.text_empty}>
              {!loaderShow ? 'Cart is empty' : ''}
            </Text>
          </View>
        )}
      </StripeProvider>
      <CustomAlert
        visible={alertVisible}
        message="You cannot add or remove items from the cart because discount requested on this cart"
        onCancel={() => setAlertVisible(false)}
        onConfirm={() => {
          setAlertVisible(false);
          let request = {
            cart_number: cartItem[0]?.cart_number,
          };
          dispatch(cartDeleteAllItem(request)).then(res => {
            if (res) {
              if (props?.route?.params?.methodCallBack) {
                props?.route?.params?.methodCallBack('cartDelete');
              }
              props.navigation.goBack();
            }
          });
        }}
        confirmText="Delete cart item"
        cancelText="Cancel"
        showCancel={true}
      />
    </View>
  );
};

export default Checkout;
