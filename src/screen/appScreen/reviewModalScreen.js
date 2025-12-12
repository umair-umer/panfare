import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  TextInput,
  Keyboard,
} from 'react-native';
import React, {useState} from 'react';
import imagePath from '../../theme/imagePath';
import AppButton from '../../component/commonButton';
import Colors from '../../theme/colors';
import fonts from '../../theme/fonts';
import RatingComponent from '../../component/RatingComponent';
import {IMAGE_URL} from '../../appRedux/apis/commonValue';
import {KeyboardScroll} from '../../component';
import {useDispatch, useSelector} from 'react-redux';
import {leaveReviewApi} from '../../appRedux/actions/dishSessionAction';
import {showToastMessage} from '../../utils/Toast';
import ImageLoadView from '../../utils/imageLoadView';
import {socketEmit, socketEvent} from '../../utils/socket';

const ReviewModalScreen = props => {
  const dispatch = useDispatch();
  const loaderShow = useSelector(state => state.loading.loadButton);
  const {userDetail, order_id} = props?.route?.params
    ? props?.route?.params
    : false;
  // console.log('order_id----------------', order_id);

  const [selectRating, setSelectRating] = useState(0);
  const [reviewMsg, setReviewMsg] = useState('');

  const methodReviewPost = () => {
    if (!selectRating) {
      showToastMessage('Please select rating.');
      return;
    }
    if (!reviewMsg || reviewMsg == '') {
      showToastMessage('Please enter a message.');
      return;
    }
    Keyboard.dismiss();
    let data = {
      chef_id: userDetail?.id,
      rating: selectRating,
      review: reviewMsg,
      order_id: order_id,
    };
    dispatch(leaveReviewApi(data)).then(status => {
      if (status) {
        let dic = {
          order_id: order_id,
        };
        // console.log('dic------->>>>', dic);
        socketEmit(socketEvent.RatingPopupUpdate, dic);

        if (props?.route?.params?.methodCallBack) {
          props?.route?.params?.methodCallBack(true);
        }
        props.navigation.goBack();
      }
    });
  };

  return (
    <View
      pointerEvents={loaderShow ? 'none' : 'auto'}
      style={styles.modal_container}>
      <View style={styles.modal_view}>
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => {
            let dic = {
              order_id: order_id,
            };
            socketEmit(socketEvent.RatingPopupUpdate, dic);
            props.navigation.goBack();
          }}
          style={styles.cancelButton}>
          <Image
            source={imagePath.closeImg}
            resizeMode="contain"
            style={styles.closeImg}
          />
        </TouchableOpacity>
        <KeyboardScroll>
          {userDetail?.profile_picture ? (
            <ImageLoadView
              source={{uri: IMAGE_URL + userDetail?.profile_picture}}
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
          <Text style={styles.chefText}>
            Let's rate your Chef's {'\n'}Service
          </Text>
          <Text style={styles.serviceText}>
            How was the service of {userDetail?.name}
          </Text>
          <View style={styles.ratingView}>
            <RatingComponent
              initialRating={selectRating}
              onRatingChange={rating => setSelectRating(rating)}
              width={35}
              height={35}
              // marginRight={1}
              // marginHorizontal={10}
            />
          </View>
          <View style={styles.view_input}>
            <TextInput
              placeholder="Write Message"
              style={styles.textInput}
              keyboardType={'default'}
              //   returnKeyType={'done'}
              value={reviewMsg}
              maxLength={250}
              multiline={true}
              onChangeText={text => {
                if (text?.length == 1) {
                  text = text?.trim();
                }
                setReviewMsg(text);
              }}
            />
          </View>
          <AppButton
            title={'Submit'}
            width={'100%'}
            onPress={() => {
              methodReviewPost();
            }}
            marginTop={25}
            isLoading={loaderShow}
          />
        </KeyboardScroll>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  modal_container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#04060cd6',
  },

  modal_view: {
    marginHorizontal: 20,
    borderRadius: 16,
    paddingVertical: 23,
    paddingHorizontal: 25,
    backgroundColor: Colors.primary.WHITE,
  },
  profileImg: {
    height: 90,
    width: 90,
    borderRadius: 36,
    alignSelf: 'center',
    marginTop: 15,
  },
  chefText: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_18,
    color: Colors.secondary.HAITI,
    textAlign: 'center',
    lineHeight: 24,
    marginTop: 10,
  },
  serviceText: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_14,
    color: Colors.secondary.WHITE_GOST,
    textAlign: 'center',
    marginTop: 10,
  },
  ratingView: {
    alignSelf: 'center',
    marginHorizontal: 10,
    marginTop: 25,
    marginBottom: 25,
  },
  textInput: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_14,
    color: Colors.secondary.DARK_BLACK,
    textAlignVertical: 'top',
    flex: 1,
  },
  view_input: {
    height: 125,
    backgroundColor: Colors.secondary.ICEBERG,
    borderRadius: 16,
    paddingHorizontal: 17,
    paddingVertical: 10,
  },
  cancelButton: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
});

export default ReviewModalScreen;
