import {
  View,
  Text,
  ImageBackground,
  Image,
  TouchableOpacity,
  BackHandler,
  Keyboard,
  SafeAreaView,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import imagePath from '../../../theme/imagePath';
import styles from './styles';
import {KeyboardScroll} from '../../../component';

import AppHeader from '../../../navigation/appHeader';
import AppButton from '../../../component/commonButton';
import AppInput from '../../../component/commonTextInputs';
import {ValidateForm} from '../../../utils/validation/validation';
import {useDispatch, useSelector} from 'react-redux';
import {forgotPasswordApi} from '../../../appRedux/actions/userSessionAction';
import {useHeaderHeight} from '@react-navigation/elements';
import CountryPicker from '../../../utils/countryPicker';

const ForgotPassword = props => {
  const headerHeight = useHeaderHeight();
  const dispatch = useDispatch();
  const loaderShow = useSelector(state => state.loading.loadButton);
  const [keyboardStatus, setKeyboardStatus] = useState(false);
  const [modalVisibleCode, setModalVisibleCode] = useState(false);
  const [forgotReq, setForgotReq] = useState({
    phone_number: '',
    country_code: '+1',
    validators: {
      phone_number: {
        type: 'phone_number',
        error: '',
      },
    },
  });

  useEffect(() => {
    AppHeader({
      ...props,
      leftIcon: true,
      leftImage: imagePath.backIcon,
      leftClick: () => {
        if (!loaderShow) {
          props.navigation.goBack();
        }
      },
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

  useEffect(() => {
    const showSubscription = Keyboard.addListener('keyboardDidShow', e => {
      setKeyboardStatus(e.endCoordinates.height);
    });
    const hideSubscription = Keyboard.addListener('keyboardWillHide', () => {
      setKeyboardStatus(0);
    });
    const hideSubscriptionDid = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardStatus(0);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
      hideSubscriptionDid.remove();
    };
  }, []);
  const handleBackButtonClick = () => {
    return true;
  };
  const methodSetupForgotRequest = (key, value) => {
    value = value.replace(
      /([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g,
      '',
    );
    if (key == 'phone_number') {
      value = value.replace(/\s/g, '');
    }
    if (key == 'phone_number') {
      value = value.replace(/[^0-9]/g, '');
    }
    let dic = {...forgotReq};
    dic[key] = value;
    if (dic.validators && dic.validators[key]) {
      dic.validators[key].error = '';
    }
    setForgotReq(dic);
  };
  const forgotUser = async () => {
    let validForm = ValidateForm(forgotReq);
    setForgotReq({...forgotReq}, validForm.value);
    if (validForm.status) {
      Keyboard.dismiss();
      let dic = {...forgotReq};
      delete dic.validators;
      dispatch(forgotPasswordApi(dic, props.navigation));
    }
  };
  const methodSetCountryCode = code => {
    methodSetupForgotRequest('country_code', code.dial_code);
    setModalVisibleCode(false);
  };
  return (
    <View pointerEvents={loaderShow ? 'none' : 'auto'} style={styles.container}>
      <KeyboardScroll>
        <View style={[styles.logo_view, {marginTop: headerHeight + 30}]}>
          <Image
            source={imagePath.logo}
            resizeMode={'contain'}
            style={styles.logo_img}
          />
        </View>

        <Text style={styles.login_text}>Forgot Password</Text>
        <Text style={styles.lorem_text}>
          Enter your registered phone number {'\n'} to receive OTP
        </Text>
        <AppInput
          label={'Phone Number'}
          marginTop={52}
          placeholder={'Enter phone number'}
          keyboardType={'numeric'}
          returnKeyType={'next'}
          value={forgotReq.phone_number}
          onChangeText={value => {
            methodSetupForgotRequest('phone_number', value);
          }}
          isErrorMsg={forgotReq.validators.phone_number.error}
          maxLength={15}
          pressCountryCode={() => {
            setModalVisibleCode(true);
          }}
          countryCode={forgotReq?.country_code}
        />
      </KeyboardScroll>
      {keyboardStatus ? (
        <></>
      ) : (
        <View style={styles.button_view}>
          <AppButton
            title={'Verify'}
            marginBottom={60}
            onPress={() => forgotUser()}
            isLoading={loaderShow}
          />
        </View>
      )}
      <CountryPicker
        show={modalVisibleCode}
        closeModal={() => setModalVisibleCode(false)}
        onSelect={value => methodSetCountryCode(value)}
      />
    </View>
  );
};

export default ForgotPassword;
