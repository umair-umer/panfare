import React, {useEffect, useState} from 'react';
import {View, TouchableOpacity, Text, StyleSheet, Image} from 'react-native';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import imagePath from '../../../theme/imagePath';
import ImageLoadView from '../../../utils/imageLoadView';
import {IMAGE_URL} from '../../../appRedux/apis/commonValue';
import BackgroundTimer from 'react-native-background-timer';
import moment from 'moment';

const DiscountRender = ({item, onReject, onApprove, onCompleteTime}) => {
  // console.log('item=====>', item);
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const createdAt = moment(item?.created_at);
    const expirationTime = createdAt.add(5, 'minutes');
    const now = moment();
    const remainingTime = expirationTime.diff(now, 'seconds');

    if (remainingTime > 0) {
      setCounter(remainingTime);
      let interval = BackgroundTimer.setInterval(() => {
        setCounter(prevCounter => {
          if (prevCounter <= 1) {
            BackgroundTimer.clearInterval(interval);
            onCompleteTime();
            return 0;
          }
          return prevCounter - 1;
        });
      }, 1000);
      return () => {
        BackgroundTimer.clearInterval(interval);
      };
    } else {
      setCounter(0);
    }
  }, [item]);

  const formatTime = seconds => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const methodRejectReq = () => {
    let req = {
      discount_id: item?.id,
      discount_amount: '',
      discount_request_status: 3,
    };
    onReject(req);
  };

  const methodApproveReq = () => {
    onApprove(item);
  };

  return item ? (
    <View style={styles.view_discount}>
      <Text style={styles.text_discount}>Discount Request</Text>
      <View style={styles.view_subView}>
        <View style={styles.view_row}>
          <View style={[styles.view_row, {flex: 1}]}>
            {item?.userdetail?.profile_picture ? (
              <ImageLoadView
                source={{uri: IMAGE_URL + item?.userdetail?.profile_picture}}
                style={styles.img_user}
                resizeMode="cover"
              />
            ) : (
              <Image
                source={imagePath.userLogo}
                style={styles.img_user}
                resizeMode="contain"
              />
            )}
            <Text numberOfLines={1} style={styles.text_name}>
              {item?.userdetail?.name}
            </Text>
          </View>
          <View style={styles.view_row}>
            <Image
              source={imagePath.iconTimer}
              resizeMode="contain"
              style={styles.img_time}
            />
            <Text
              style={[styles.text_name, {color: Colors.secondary.DARK_BLUE}]}>
              {formatTime(counter)}
            </Text>
          </View>
        </View>
        <Text style={styles.text_order}>Order Details:</Text>
        {item?.cartdetail?.length ? (
          item?.cartdetail?.map((data, i) => {
            // console.log('data------',data);
            return (
              <View key={i} style={styles.view_row}>
                <View style={[styles.view_row, {flex: 1}]}>
                  <Text
                    numberOfLines={1}
                    style={[styles.text_dish, {maxWidth: '70%'}]}>
                    {data?.dishdetail?.dish_name}
                  </Text>
                  <Text style={[styles.text_dish, {marginLeft: 20}]}>
                    x{data?.quantity}
                  </Text>
                </View>
                <Text style={styles.text_dish}>
                  ${Number(data?.dishdetail?.price).toFixed(2)}
                </Text>
              </View>
            );
          })
        ) : (
          <></>
        )}
        {/* {item?.sub_total && item?.total_amount ? (
          <View
            style={[
              styles.view_row,
              {justifyContent: 'space-between', marginTop: 5},
            ]}>
            <Text style={styles.text_dish}>Additional Taxes</Text>
            <Text style={styles.text_dish}>
              $
              {(Number(item?.total_amount) - Number(item?.sub_total)).toFixed(
                2,
              )}
            </Text>
          </View>
        ) : (
          <></>
        )} */}
        <View
          style={[
            styles.view_row,
            {justifyContent: 'space-between', marginTop: 5},
          ]}>
          <Text style={styles.text_total}>Total Value</Text>
          <Text style={styles.text_total}>
            ${Number(item?.sub_total).toFixed(2)}
          </Text>
        </View>
        <View style={[styles.view_row, {marginTop: 15}]}>
          <TouchableOpacity
            style={styles.view_btn}
            activeOpacity={0.6}
            onPress={methodRejectReq}>
            <Text style={styles.text_btn}>Reject</Text>
          </TouchableOpacity>
          <View style={{width: 20}} />
          <TouchableOpacity
            style={[
              styles.view_btn,
              {backgroundColor: Colors.primary.APP_COLOR},
            ]}
            activeOpacity={0.6}
            onPress={methodApproveReq}>
            <Text style={styles.text_btn}>Approve</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  ) : (
    <></>
  );
};

const styles = StyleSheet.create({
  view_discount: {
    backgroundColor: Colors.secondary.DARK_BLUE,
    marginHorizontal: 20,
    borderRadius: 20,
    marginBottom: 8,
  },
  text_discount: {
    fontSize: fonts.SIZE_16,
    fontFamily: fonts.Montserrat_SemiBold,
    color: Colors.primary.WHITE,
    marginHorizontal: 15,
    marginVertical: 11,
  },
  view_subView: {
    backgroundColor: Colors.secondary.ICEBERG,
    padding: 15,
    borderRadius: 20,
  },
  img_user: {
    height: 32,
    width: 32,
    borderRadius: 50,
  },
  text_name: {
    fontSize: fonts.SIZE_14,
    fontFamily: fonts.Montserrat_Medium,
    color: Colors.primary.BLACK,
    marginHorizontal: 10,
  },
  view_row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text_order: {
    fontSize: fonts.SIZE_14,
    fontFamily: fonts.Montserrat_Medium,
    color: Colors.primary.BLACK,
    marginTop: 10,
    marginBottom: 6,
  },
  text_dish: {
    fontSize: fonts.SIZE_14,
    fontFamily: fonts.Montserrat_Regular,
    color: Colors.primary.BLACK,
  },
  text_total: {
    fontSize: fonts.SIZE_14,
    fontFamily: fonts.Montserrat_SemiBold,
    color: Colors.primary.BLACK,
  },
  text_btn: {
    fontSize: fonts.SIZE_16,
    fontFamily: fonts.Montserrat_Medium,
    color: Colors.primary.WHITE,
  },
  view_btn: {
    borderRadius: 8,
    backgroundColor: Colors.secondary.WHITE_GOST,
    alignItems: 'center',
    justifyContent: 'center',
    height: 40,
    flex: 1,
  },
});

export default DiscountRender;
