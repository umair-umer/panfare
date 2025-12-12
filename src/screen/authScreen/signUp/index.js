import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Keyboard,
  BackHandler,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import imagePath from '../../../theme/imagePath';
import styles from './styles';
import {KeyboardScroll} from '../../../component';
import AppButton from '../../../component/commonButton';
import AppInput from '../../../component/commonTextInputs';
import {DEVICE_INFO} from '../../../utils/helper';
import {ValidateForm} from '../../../utils/validation/validation';
import {useDispatch, useSelector} from 'react-redux';
import {showToastMessage} from '../../../utils/Toast';
import {checkUserApi} from '../../../appRedux/actions/userSessionAction';
import CountryPicker from '../../../utils/countryPicker';
import Colors from '../../../theme/colors';

const SignUp = props => {
  const dispatch = useDispatch();
  const loaderShow = useSelector(state => state.loading.loadButton);
  const [modalVisibleCode, setModalVisibleCode] = useState(false);
  const emailRef = useRef();
  const passRef = useRef();
  const ref_Confirm_Password = useRef();
  const [eyeOne, setEyeOne] = useState(true);
  const [eyeTwo, setEyeTwo] = useState(true);
  const [radio, setRadio] = useState(false);
  const [signupFormData, setSignupFormData] = useState({
    phone_number: '',
    country_code: '+1',
    email: '',
    password: '',
    confirm_password: '',
    ...DEVICE_INFO,
    validators: {
      phone_number: {
        type: 'phone_number',
        error: '',
      },
      email: {
        type: 'email',
        error: '',
      },
      password: {
        type: 'password',
        error: '',
      },
      confirm_password: {
        type: 'confirm_password',
        error: '',
      },
    },
  });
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

  const handleBackButtonClick = () => {
    return true;
  };

  const clearInputField = () => {
    setSignupFormData({
      phone_number: '',
      email: '',
      password: '',
      confirm_password: '',
      country_code: '+1',
      ...DEVICE_INFO,
      validators: {
        phone_number: {
          type: 'phone_number',
          error: '',
        },
        email: {
          type: 'email',
          error: '',
        },
        password: {
          type: 'password',
          error: '',
        },
        confirm_password: {
          type: 'confirm_password',
          error: '',
        },
      },
    });
  };

  const methodSetupSignUpRequest = (key, value) => {
    value = value.replace(
      /([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g,
      '',
    );
    if (
      key == 'phone_number' ||
      key == 'password' ||
      key == 'confirm_password'
    ) {
      value = value.replace(/\s/g, '');
    }
    if (key == 'phone_number') {
      value = value.replace(/[^0-9]/g, '');
    }
    let dic = {...signupFormData};
    dic[key] = value;
    if (dic.validators && dic.validators[key]) {
      dic.validators[key].error = '';
    }
    setSignupFormData(dic);
  };
  const signUpUser = async () => {
    let validForm = ValidateForm(signupFormData);
    setSignupFormData({...signupFormData}, validForm.value);

    if (validForm.status) {
      if (!radio) {
        showToastMessage(
          'Please agree with Privacy Policy and Terms & Conditions',
        );
        return;
      }
      Keyboard.dismiss();
      let request = {...signupFormData};
      delete request.validators;
      dispatch(checkUserApi(request, props?.navigation));
    }
  };
  const methodSetCountryCode = code => {
    methodSetupSignUpRequest('country_code', code.dial_code);
    setModalVisibleCode(false);
  };
  return (
    <View style={styles.container}>
      <KeyboardScroll>
        <View style={styles.logo_view}>
          <Image
            source={imagePath.logo}
            resizeMode={'contain'}
            style={styles.logo_img}
          />
        </View>
        <Text style={styles.login_text}>Sign Up</Text>
        <Text style={styles.lorem_text}>
          {'Enter your details to create \n your account'}
        </Text>

        <AppInput
          label={'Phone Number'}
          marginTop={52}
          placeholder={'Enter phone number'}
          keyboardType={'numeric'}
          returnKeyType={'next'}
          value={signupFormData.phone_number}
          onChangeText={value => {
            methodSetupSignUpRequest('phone_number', value);
          }}
          setFocus={() => {
            emailRef.current?.focus();
          }}
          isErrorMsg={signupFormData.validators.phone_number.error}
          maxLength={15}
          editable={!loaderShow}
          pressCountryCode={() => {
            setModalVisibleCode(true);
          }}
          countryCode={signupFormData?.country_code}
        />
        <AppInput
          label={'Email'}
          placeholder={'Email'}
          keyboardType={'email-address'}
          returnKeyType={'next'}
          getFocus={emailRef}
          value={signupFormData.email}
          rightIcon={signupFormData.email ? imagePath.atomsSelectors : ''}
          onPressEye={() => {
            setEmailToggle(!emilToggle);
          }}
          setFocus={() => {
            passRef.current?.focus();
          }}
          onChangeText={value => {
            methodSetupSignUpRequest('email', value);
          }}
          isErrorMsg={signupFormData.validators.email.error}
          maxLength={50}
          leftIcon={imagePath.message_img}
          editable={!loaderShow}
        />

        <AppInput
          label={'Password'}
          placeholder={'Enter password'}
          keyboardType={'default'}
          returnKeyType={'next'}
          value={signupFormData.password}
          onChangeText={value => methodSetupSignUpRequest('password', value)}
          getFocus={passRef}
          setFocus={() => {
            ref_Confirm_Password.current.focus();
          }}
          isErrorMsg={signupFormData.validators.password.error}
          maxLength={16}
          rightIcon={eyeOne ? imagePath.eyeClose : imagePath.eyeOpen}
          onPressEye={() => {
            setEyeOne(!eyeOne);
          }}
          isPassword={eyeOne}
          secureTextEntry={eyeOne}
          leftIcon={imagePath.lock_img}
          editable={!loaderShow}
        />
        <AppInput
          label={'Confirm Password'}
          placeholder={'Enter confirm password'}
          keyboardType={'default'}
          returnKeyType={'done'}
          value={signupFormData.confirm_password}
          onChangeText={value =>
            methodSetupSignUpRequest('confirm_password', value)
          }
          isErrorMsg={signupFormData.validators.confirm_password.error}
          maxLength={16}
          rightIcon={eyeTwo ? imagePath.eyeClose : imagePath.eyeOpen}
          onPressEye={() => {
            setEyeTwo(!eyeTwo);
          }}
          isPassword={eyeTwo}
          secureTextEntry={eyeTwo}
          getFocus={ref_Confirm_Password}
          leftIcon={imagePath.lock_img}
          editable={!loaderShow}
        />

        <View style={styles.check_view}>
          <TouchableOpacity
            onPress={() => {
              if (!loaderShow) {
                setRadio(!radio);
              }
            }}
            style={styles.uncheckTouch}>
            <Image
              resizeMode="contain"
              source={radio ? imagePath.check : imagePath.unCheck}
              style={styles.uncheck_img}
            />
          </TouchableOpacity>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              flexWrap: 'wrap',
              flex: 1,
            }}>
            <Text style={styles.agree_text}>I agree with </Text>
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() => {
                if (!loaderShow) {
                  props.navigation.navigate('AboutUs', {
                    title: 'Privacy Policy',
                  });
                }
              }}>
              <Text style={styles.terms_text}>Privacy Policy</Text>
            </TouchableOpacity>
            <Text style={styles.agree_text}> & </Text>
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() => {
                if (!loaderShow) {
                  props.navigation.navigate('AboutUs', {
                    title: 'Terms & Conditions',
                  });
                }
              }}>
              <Text style={styles.terms_text}>Terms & Conditions</Text>
            </TouchableOpacity>
          </View>
        </View>
        <AppButton
          title={'Sign Up'}
          onPress={() => {
            signUpUser();
          }}
          marginTop={30}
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
        <View style={styles.sign_view}>
          <Text style={styles.have_text}>Have an account? </Text>
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => {
              if (!loaderShow) {
                clearInputField();
                props.navigation.navigate('Login');
              }
            }}>
            <Text style={styles.sign_text}>Login</Text>
          </TouchableOpacity>
        </View>
        <CountryPicker
          show={modalVisibleCode}
          closeModal={() => setModalVisibleCode(false)}
          onSelect={value => methodSetCountryCode(value)}
        />
      </KeyboardScroll>
    </View>
  );
};

export default SignUp;
