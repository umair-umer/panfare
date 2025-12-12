import {
  BackHandler,
  Image,
  Keyboard,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import AppInput from '../../../component/commonTextInputs';
import {DEVICE_INFO} from '../../../utils/helper';
import {ValidateForm} from '../../../utils/validation/validation';
import imagePath from '../../../theme/imagePath';
import AppButton from '../../../component/commonButton';
import {KeyboardScroll} from '../../../component';
import {useDispatch, useSelector} from 'react-redux';
import styles from './styles';
import {kRememberData} from '../../../appRedux/apis/commonValue';
import {getData} from '../../../appRedux/apis/keyChain';
import {loginUserApi} from '../../../appRedux/actions/userSessionAction';
import {useFocusEffect} from '@react-navigation/native';
import CountryPicker from '../../../utils/countryPicker';
import Colors from '../../../theme/colors';

const Login = props => {
  const dispatch = useDispatch();
  const loaderShow = useSelector(state => state.loading.loadButton);
  const [modalVisibleCode, setModalVisibleCode] = useState(false);
  const [eyeToggle, setEyeToggle] = useState(true);
  const [remember, setRemember] = useState(false);
  const phoneNumberRef = useRef(null);
  const [loginReq, setLoginRequest] = useState({
    phone_number: '',
    country_code: '+1',
    password: '',
    ...DEVICE_INFO,
    validators: {
      phone_number: {
        type: 'phone_number',
        error: '',
      },
      password: {
        type: 'password_login',
        error: '',
      },
    },
  });

  useFocusEffect(
    React.useCallback(() => {
      methodCheckSavedCredentials();
    }, []),
  );
  useEffect(() => {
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
    const unsubscribe = props.navigation.addListener('focus', () => {
      clearInputField();
    });

    return unsubscribe;
  }, [props.navigation]);

  const handleBackButtonClick = () => {
    return true;
  };
  async function methodCheckSavedCredentials(type) {
    let RememberMeData = await getData(kRememberData);
    if (RememberMeData) {
      setLoginRequest({
        ...loginReq,
        phone_number: RememberMeData?.phone_number,
        country_code: RememberMeData?.country_code,
        password: RememberMeData?.password,
      });
      setRemember(RememberMeData ? true : false);
    }
  }

  const clearInputField = () => {
    setLoginRequest({
      phone_number: '',
      country_code: '+1',
      password: '',
      ...DEVICE_INFO,

      validators: {
        phone_number: {
          type: 'phone_number',
          error: '',
        },
        password: {
          type: 'password_login',
          error: '',
        },
      },
    });
  };

  const methodSetupSignInRequest = (key, value) => {
    if (key == 'password' || key == 'phone_number') {
      value = value.replace(
        /([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g,
        '',
      );
    }
    if (key == 'password' || key == 'phone_number') {
      value = value.replace(/\s/g, '');
    }
    if (key == 'phone_number') {
      value = value.replace(/[^0-9]/g, '');
    }
    let dic = {...loginReq};
    dic[key] = value;
    if (dic.validators && dic.validators[key]) {
      dic.validators[key].error = '';
    }
    setLoginRequest(dic);
  };
  const loginUser = async () => {
    let validForm = ValidateForm(loginReq);
    setLoginRequest({...loginReq}, validForm.value);
    if (validForm.status) {
      Keyboard.dismiss();
      let request = {...loginReq};
      delete request.validators;
      dispatch(loginUserApi(request, props.navigation, remember));
    }
  };
  const methodSetCountryCode = code => {
    methodSetupSignInRequest('country_code', code.dial_code);
    setModalVisibleCode(false);
  };
  // const useEmailValidation = email => {
  //   const isEmailValid = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email); // use any validator you want
  //   return isEmailValid;
  // };
  // const usePasswordValidation = password => {
  //   const isPasswordValid =
  //     /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/.test(password); // use any validator you want
  //   return isPasswordValid;
  // };
  // const isEmailValid = useEmailValidation(loginReq.email);
  // const isPasswordValid = usePasswordValidation(loginReq.password);
  // const isFormValid = isEmailValid && isPasswordValid;
  return (
    <View pointerEvents={loaderShow ? 'none' : 'auto'} style={styles.container}>
      <KeyboardScroll>
        <Image
          source={imagePath.logo}
          resizeMode="contain"
          style={styles.logo_img}
        />
        <Text style={styles.login_text}>Login</Text>
        <Text style={styles.lorem_text}>
          Enter your login details to {'\n'} access your account
        </Text>
        <AppInput
          label={'Phone Number'}
          marginTop={52}
          placeholder={'Enter phone number'}
          keyboardType={'numeric'}
          returnKeyType={'next'}
          value={loginReq.phone_number}
          onChangeText={value => {
            methodSetupSignInRequest('phone_number', value);
          }}
          setFocus={() => {
            phoneNumberRef.current?.focus();
          }}
          isErrorMsg={loginReq.validators.phone_number.error}
          maxLength={15}
          pressCountryCode={() => {
            setModalVisibleCode(true);
          }}
          countryCode={loginReq?.country_code}
        />
        <AppInput
          label={'Password'}
          placeholder={'Enter password'}
          rightIcon={eyeToggle ? imagePath.eyeClose : imagePath.eyeOpen}
          onPressEye={() => {
            setEyeToggle(!eyeToggle);
          }}
          returnKeyType={'done'}
          keyboardType={'default'}
          getFocus={phoneNumberRef}
          value={loginReq.password}
          onChangeText={value => {
            methodSetupSignInRequest('password', value);
          }}
          secureTextEntry={eyeToggle}
          isErrorMsg={loginReq.validators.password.error}
          maxLength={16}
        />
        <View style={styles.mainRememberView}>
          <View style={styles.rememberView}>
            <TouchableOpacity
              onPress={() => {
                setRemember(!remember);
              }}
              style={styles.uncheckTouch}>
              <Image
                resizeMode="contain"
                source={remember ? imagePath.check : imagePath.unCheck}
                style={styles.uncheck_img}
              />
            </TouchableOpacity>
            <Text style={styles.rememberText}>Remember me</Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              if (!loaderShow) {
                props.navigation.navigate('ForgotPassword');
              }
            }}
            activeOpacity={0.8}>
            <Text style={styles.forgot_text}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>
        <AppButton
          title={'Login'}
          marginTop={50}
          onPress={() => {
            loginUser();
          }}
          isLoading={loaderShow}
        />
        <AppButton
          title={'Guest User'}
          marginTop={15}
          onPress={() => {
            if (!loaderShow) {
              global.guestUser = true;
              props.navigation.reset({
                index: 0,
                routes: [{name: 'BottomTab'}],
              });
            }
          }}
          backgroundColor={Colors.secondary.DARK_BLUE}
          height={45}
        />

        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => {
            props.navigation.navigate('SignUp');
          }}
          style={styles.signup_view}>
          <Text style={styles.don_text}>
            Don’t have an account?{' '}
            <Text style={styles.signup_text}>Sign Up</Text>
          </Text>
        </TouchableOpacity>
        <CountryPicker
          show={modalVisibleCode}
          closeModal={() => setModalVisibleCode(false)}
          onSelect={value => methodSetCountryCode(value)}
        />
      </KeyboardScroll>
    </View>
  );
};

export default Login;
