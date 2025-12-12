import {
  View,
  Text,
  ImageBackground,
  Image,
  BackHandler,
  Keyboard,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import imagePath from '../../../theme/imagePath';
import styles from './styles';
import {KeyboardScroll} from '../../../component';
import AppButton from '../../../component/commonButton';
import AppInput from '../../../component/commonTextInputs';
import {ValidateForm} from '../../../utils/validation/validation';
import {resetPasswordApi} from '../../../appRedux/actions/userSessionAction';
import {useDispatch, useSelector} from 'react-redux';
import AppHeader from '../../../navigation/appHeader';

const ResetPassword = props => {
  const dispatch = useDispatch();
  const loaderShow = useSelector(state => state.loading.loadButton);

  const {forgotUser} = props?.route?.params ? props?.route?.params : false;
  const [eyeToggle, setEyeToggle] = useState(true);
  const [keyboardStatus, setKeyboardStatus] = useState(false);
  const [eyeTwo, setEyeTwo] = useState(true);
  const passwordRef = useRef('');
  const [resetReq, setResetReq] = useState({
    new_password: '',
    confirm_password: '',
    validators: {
      new_password: {
        type: 'new_password',
        error: '',
      },
      confirm_password: {
        type: 'confirm_password',
        error: '',
      },
    },
  });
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
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      function () {
        if (loaderShow) {
          return true;
        } else {
          props?.navigation?.pop(2);
        }
      },
    );
    AppHeader({
      ...props,
      leftIcon: true,
      leftImage: imagePath.backIcon,
      leftClick: () => {
        if (!loaderShow) {
          props.navigation.pop(2);
        }
      },
    });

    return () => backHandler.remove();
  }, [loaderShow]);

  const methodSetupResetRequest = (key, value) => {
    value = value.replace(
      /([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g,
      '',
    );
    if (key == 'new_password' || key == 'confirm_password') {
      value = value.replace(/\s/g, '');
    }
    let dic = {...resetReq};
    dic[key] = value;
    if (dic.validators && dic.validators[key]) {
      dic.validators[key].error = '';
    }
    setResetReq(dic);
  };

  const resetUserPassword = async () => {
    let validForm = ValidateForm(resetReq);
    setResetReq({...resetReq}, validForm.value);
    if (validForm.status) {
      Keyboard.dismiss();
      let dic = {...resetReq};
      delete dic.validators;
      let data = {
        password: dic?.new_password,
        otp: forgotUser?.otp,
        phone_number: forgotUser?.phone_number,
        country_code: forgotUser?.country_code,
      };
      dispatch(resetPasswordApi(data, props.navigation));
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.logo_view}>
        <Image
          source={imagePath.logo}
          resizeMode={'contain'}
          style={styles.logo_img}
        />
      </View>

      <KeyboardScroll>
        <Text style={styles.login_text}>Reset Password</Text>
        <Text style={styles.lorem_text}>Create a new password</Text>
        <AppInput
          label={'Password'}
          marginTop={60}
          placeholder={'Enter password'}
          rightIcon={eyeToggle ? imagePath.eyeClose : imagePath.eyeOpen}
          onPressEye={() => {
            setEyeToggle(!eyeToggle);
          }}
          isPassword={eyeToggle}
          keyboardType={'default'}
          returnKeyType={'next'}
          setFocus={() => {
            passwordRef.current?.focus();
          }}
          value={resetReq.new_password}
          onChangeText={value => methodSetupResetRequest('new_password', value)}
          secureTextEntry={eyeToggle}
          isErrorMsg={resetReq.validators.new_password.error}
          maxLength={16}
        />
        <AppInput
          label={'Confirm Password'}
          placeholder={'Enter confirm password'}
          rightIcon={eyeTwo ? imagePath.eyeClose : imagePath.eyeOpen}
          onPressEye={() => {
            setEyeTwo(!eyeTwo);
          }}
          isPassword={eyeToggle}
          keyboardType={'default'}
          returnKeyType={'done'}
          getFocus={passwordRef}
          value={resetReq.confirm_password}
          onChangeText={value =>
            methodSetupResetRequest('confirm_password', value)
          }
          secureTextEntry={eyeTwo}
          isErrorMsg={resetReq.validators.confirm_password.error}
          maxLength={16}
        />
      </KeyboardScroll>
      {!keyboardStatus ? (
        <View style={styles.button_view}>
          <AppButton
            title={'Submit'}
            onPress={() => resetUserPassword()}
            isLoading={loaderShow}
          />
        </View>
      ) : (
        <></>
      )}
    </View>
  );
};

export default ResetPassword;
