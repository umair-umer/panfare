import {View, Text, Image, TouchableOpacity, BackHandler} from 'react-native';
import React, {useEffect, useState} from 'react';
import AppHeader from '../../../navigation/appHeader';
import imagePath from '../../../theme/imagePath';
import styles from './styles';
import AppButton from '../../../component/commonButton';
import AppInput from '../../../component/commonTextInputs';
import {KeyboardScroll} from '../../../component';
import {showToastMessage} from '../../../utils/Toast';
import {useDispatch, useSelector} from 'react-redux';
import {cancelDaysReqApi} from '../../../appRedux/actions/dishSessionAction';
import {kUserData} from '../../../appRedux/apis/commonValue';
import {setData} from '../../../appRedux/apis/keyChain';
import {setUserData} from '../../../utils/helper';
import {setUserDataPayLoad} from '../../../appRedux/actions/userSessionAction';
import {USER_DATA_KEY} from '../../../appRedux/constants/userSessionType';

const CancellationPolicy = props => {
  const loaderShow = useSelector(state => state.loading.loadButton);
  const userData = useSelector(state => state.session.userData);
  const dispatch = useDispatch();
  const [daysCancel, setDaysCancel] = useState(
    userData?.refund_policy ? userData?.refund_policy?.toString() : '',
  );
  useEffect(() => {
    AppHeader({
      ...props,
      leftIcon: true,
      leftImage: imagePath.backIcon,
      leftClick: () => {
        props.navigation.goBack();
      },
      headerTitle: true,
      Title: 'Order Cancelation Policy',
    });
    if (loaderShow) {
      let backEvent = BackHandler.addEventListener(
        'hardwareBackPress',
        handleBackButtonClick,
      );

      return () => {
        backEvent.remove();
      };
    }
  }, [loaderShow]);

  const handleBackButtonClick = () => {
    return true;
  };

  const methodConfirm = () => {
    if (!daysCancel || daysCancel == '') {
      showToastMessage('Please enter number of days');
      return;
    }
    let request = {
      days: daysCancel,
    };
    dispatch(cancelDaysReqApi(request, props.navigation)).then(res => {
      if (res && res?.data) {
        let userDetail = {...userData};
        userDetail.refund_policy = res?.data?.refund_policy;
        setData(kUserData, userDetail);
        setUserData(userDetail);
        dispatch(setUserDataPayLoad(USER_DATA_KEY, userDetail));
      }
    });
  };

  return (
    <View pointerEvents={loaderShow ? 'none' : 'auto'} style={styles.container}>
      <KeyboardScroll>
        <Image
          source={imagePath.refundImg}
          resizeMode="contain"
          style={styles.refundImg}
        />
        <Text style={styles.refundText}>Refund Policy</Text>
        <Text style={styles.loremText}>
          Set the number of days before the order date that customers can cancel
          for a full refund. This policy will apply to all future orders.
        </Text>
        <Text style={styles.refundText}>
          Provide full refund if {'\n'}canceled before
        </Text>
        {/* <TouchableOpacity
                onPress={() => {
                    setShowDropDown(true);
                }}
                activeOpacity={0.6}
                style={styles.view_input}>
                <Text
                    numberOfLines={2}
                    style={styles.text_input}>
                    {'Select number of days'}
                </Text>
                <Image
                    source={imagePath.leftArrow}
                    resizeMode="contain"
                    style={styles.img_down}
                />
            </TouchableOpacity> */}

        {/* <View style={styles.view_input}> */}
        <AppInput
          placeholder={'Enter number of days'}
          keyboardType={'numeric'}
          returnKeyType={'done'}
          value={daysCancel}
          onChangeText={text => {
            if (text?.length == 1 && text == '0') {
              text = '';
            }
            if (text?.length == 1) {
              text = text?.trim();
            }
            text = text.replace(/[^0-9]/g, '');
            setDaysCancel(text);
          }}
          maxLength={2}
          marginTop={20}
          marginHorizontal={20}
        />

        {/* </View> */}
        <AppButton
          title="Confirm"
          marginTop={50}
          marginBottom={30}
          onPress={() => {
            methodConfirm();
          }}
          width={'90%'}
          isLoading={loaderShow}
        />
      </KeyboardScroll>
    </View>
  );
};

export default CancellationPolicy;
