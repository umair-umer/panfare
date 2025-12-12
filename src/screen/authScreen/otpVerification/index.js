import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  Keyboard,
  Image,
  BackHandler,
  ActivityIndicator,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import imagePath from '../../../theme/imagePath';
import styles from './styles';
import {KeyboardScroll} from '../../../component';
import AppHeader from '../../../navigation/appHeader';
import AppButton from '../../../component/commonButton';
import OTPTextView from 'react-native-otp-textinput';
import BackgroundTimer from 'react-native-background-timer';
import {showToastMessage} from '../../../utils/Toast';
import {
  registerApi,
  resendOtpApi,
  verifyOtpApi,
} from '../../../appRedux/actions/userSessionAction';
import {useDispatch, useSelector} from 'react-redux';
import {useHeaderHeight} from '@react-navigation/elements';
import fonts from '../../../theme/fonts';
import Colors from '../../../theme/colors';

const OtpVerification = props => {
  const dispatch = useDispatch();
  const loaderShow = useSelector(state => state.loading.loadButton);
  const headerHeight = useHeaderHeight();
  const {signUpReq, forgotUser} = props?.route?.params
    ? props?.route?.params
    : false;
  const otpInput = useRef(null);
  const [otp, setOtp] = useState('');
  const [counter, setCounter] = useState(30);
  const [resendOtp, setResendOtp] = useState(false);
  useEffect(() => {
    let interval = BackgroundTimer.setInterval(() => {
      if (counter <= 0) {
        BackgroundTimer.clearInterval(interval);
        BackgroundTimer.stop();
      } else {
        setCounter(counter - 1);
      }
    }, 1000);
    return () => {
      BackgroundTimer.clearInterval(interval);
      BackgroundTimer.stop();
    };
  }, [counter]);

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
  const handleBackButtonClick = () => {
    return true;
  };
  const methodSignUpAPI = async () => {
    Keyboard.dismiss();
    if (otp == '') {
      showToastMessage('Please enter OTP');
      return;
    }
    let RegExp = /^\d+$/;
    if (!RegExp.test(otp)) {
      showToastMessage('Please enter only numeric values.');
      return;
    }

    if (otp.length != 6) {
      showToastMessage('Invalid OTP.');
      return false;
    }
    if (signUpReq) {
      signUpApiRequestMethod();
    } else {
      if (otp == forgotUser?.otp) {
        props.navigation.navigate('ResetPassword', {forgotUser: forgotUser});
        otpInput.current.clear();
      } else {
        showToastMessage('invalid OTP.');
      }
    }
  };

  const signUpApiRequestMethod = () => {
    let request = {
      ...signUpReq,
      otp: otp,
    };
    dispatch(registerApi(request, props?.navigation));
  };

  const resentOtp = () => {
    setResendOtp(true);
    otpInput.current.clear();
    let dic = signUpReq
      ? {
          phone_number: signUpReq?.phone_number,
          country_code: signUpReq?.country_code,
        }
      : {
          phone_number: forgotUser?.phone_number,
          country_code: forgotUser?.country_code,
        };

    dispatch(resendOtpApi(dic, props.navigation)).then(res => {
      setResendOtp(false);
      if (res?.status) {
        setCounter(30);
        if (!signUpReq) {
          forgotUser.otp = res?.data?.otp;
        }
      }
    });
  };

  const methodConvertString = () => {
    let string = signUpReq ? signUpReq?.phone_number : forgotUser?.phone_number;
    if (string && string?.length) {
      return `XXXXX${string.substring(string.length, string.length - 4)}`;
    } else {
      return '';
    }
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

        <View>
          <Text style={[styles.otpVerificationStyle]}>OTP Verification</Text>

          <Text style={styles.otpInstructionStyle}>
            {`A 6-digit verification code \n was just sent to ${methodConvertString()}`}
          </Text>

          <View style={styles.view_otp}>
            <OTPTextView
              ref={otpInput}
              handleTextChange={text => {
                setOtp(text);
              }}
              inputCount={6}
              keyboardType="numeric"
              tintColor={'black'}
              offTintColor={'black'}
              textInputStyle={styles.otpInput}
              style={styles.input_box}
            />
          </View>

          {counter > 0 ? (
            <Text style={[styles.contDownText]}>
              TRY AGAIN IN 00 : {counter > 9 ? counter : '0' + counter} s
            </Text>
          ) : (
            <View style={styles.coded_send_view}>
              <Text style={styles.sec_text}>Didn't receive the code?</Text>
              <TouchableOpacity
                activeOpacity={0.6}
                hitSlop={{left: 5, right: 5, top: 5, bottom: 5}}
                onPress={() => {
                  resentOtp();
                }}>
                {resendOtp ? (
                  <View style={{marginHorizontal: 10}}>
                    <ActivityIndicator
                      size={'small'}
                      color={Colors.primary.BLACK}
                    />
                  </View>
                ) : (
                  <Text
                    style={[
                      styles.sec_text,
                      {fontFamily: fonts.Montserrat_ExtraBold},
                    ]}>
                    {' '}
                    Resend
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          )}
        </View>

        <View style={styles.button_view}>
          <AppButton
            title="Verify"
            marginBottom={60}
            marginHorizontal={1}
            onPress={() => {
              methodSignUpAPI();
            }}
            isLoading={loaderShow}
          />
        </View>
      </KeyboardScroll>
    </View>
  );
};

export default OtpVerification;
