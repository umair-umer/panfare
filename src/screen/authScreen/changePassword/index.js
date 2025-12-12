import {
  View,
  Text,
  ImageBackground,
  Image,
  Keyboard,
  BackHandler,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import imagePath from '../../../theme/imagePath';
import styles from './styles';
import {KeyboardScroll} from '../../../component';
import AppHeader from '../../../navigation/appHeader';
import AppButton from '../../../component/commonButton';
import Colors from '../../../theme/colors';
import AppInput from '../../../component/commonTextInputs';
import {ValidateForm} from '../../../utils/validation/validation';
import {changePasswordApi} from '../../../appRedux/actions/userSessionAction';
import {useDispatch, useSelector} from 'react-redux';
import {useHeaderHeight} from '@react-navigation/elements';

const ChangePassword = props => {
  const loaderShow = useSelector(state => state.loading.loadButton);
  const dispatch = useDispatch();

  const headerHeight = useHeaderHeight();
  const [eyeToggle, setEyeToggle] = useState(true);
  const [eyeOne, setEyeOne] = useState(true);
  const [eyeTwo, setEyeTwo] = useState(true);
  const nameRef = useRef();
  const passwordRef = useRef(null);

  const [changePasswordReq, setChangePasswordRequest] = useState({
    current_password: '',
    new_password: '',
    new_confirmation: '',
    validators: {
      current_password: {
        type: 'current_password',
        error: '',
      },
      new_password: {
        type: 'new_password',
        error: '',
      },
      new_confirmation: {
        type: 'confirm_password',
        error: '',
      },
    },
  });

  useEffect(() => {
    AppHeader({
      ...props,
      leftIcon: true,
      leftImage: imagePath.backIcon,
      headerTitle: true,
      Title: 'Change Password',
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
  const methodSetupChangePasswordRequest = (key, value) => {
    value = value.replace(
      /([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g,
      '',
    );
    if (
      key == 'current_password' ||
      key == 'new_password' ||
      key == 'new_confirmation'
    ) {
      value = value.replace(/\s/g, '');
    }
    let dic = {...changePasswordReq};
    dic[key] = value;
    if (dic.validators && dic.validators[key]) {
      dic.validators[key].error = '';
    }

    setChangePasswordRequest(dic);
  };

  const methodChangePassword = async () => {
    let validForm = ValidateForm(changePasswordReq);
    setChangePasswordRequest({...changePasswordReq}, validForm.value);
    if (validForm.status) {
      Keyboard.dismiss();
      let dic = {...changePasswordReq};
      delete dic.validators;
      let data = {
        old_password: dic?.current_password,
        new_password: dic?.new_password,
      };
      dispatch(changePasswordApi(data, props.navigation));
    }
  };

  return (
    <View pointerEvents={loaderShow ? 'none' : 'auto'} style={styles.container}>
      <KeyboardScroll>
        <View style={[styles.log_view, {marginTop: 50}]}>
          <Image
            resizeMode="Cover"
            style={styles.logo_img}
            source={imagePath.logo}
          />
        </View>
        <Text style={styles.lorem_text}>
          Set new password for{'\n'} your account.
        </Text>
        <View>
          <AppInput
            label={'Old Password'}
            marginTop={38}
            placeholder={'Enter old password'}
            keyboardType={'default'}
            returnKeyType={'next'}
            value={changePasswordReq.current_password}
            onChangeText={value => {
              methodSetupChangePasswordRequest('current_password', value);
            }}
            setFocus={() => {
              nameRef.current?.focus();
            }}
            isErrorMsg={changePasswordReq.validators.current_password.error}
            rightIcon={eyeToggle ? imagePath.eyeClose : imagePath.eyeOpen}
            maxLength={16}
            onPressEye={() => {
              setEyeToggle(!eyeToggle);
            }}
            secureTextEntry={eyeToggle}
          />

          <AppInput
            label={'New Password'}
            placeholder={'Enter new password'}
            keyboardType={'default'}
            returnKeyType={'next'}
            value={changePasswordReq.new_password}
            onChangeText={value => {
              methodSetupChangePasswordRequest('new_password', value);
            }}
            getFocus={nameRef}
            setFocus={() => {
              passwordRef.current?.focus();
            }}
            isErrorMsg={changePasswordReq.validators.new_password.error}
            maxLength={16}
            rightIcon={eyeOne ? imagePath.eyeClose : imagePath.eyeOpen}
            onPressEye={() => {
              setEyeOne(!eyeOne);
            }}
            secureTextEntry={eyeOne}
          />
          <AppInput
            label={'Confirm New Password'}
            placeholder={'Enter confirm new password'}
            keyboardType={'default'}
            returnKeyType={'done'}
            getFocus={passwordRef}
            rightIcon={eyeTwo ? imagePath.eyeClose : imagePath.eyeOpen}
            onPressEye={() => {
              setEyeTwo(!eyeTwo);
            }}
            isPassword={eyeTwo}
            secureTextEntry={eyeTwo}
            value={changePasswordReq.new_confirmation}
            onChangeText={value => {
              methodSetupChangePasswordRequest('new_confirmation', value);
            }}
            isErrorMsg={changePasswordReq.validators.new_confirmation.error}
            maxLength={16}
          />
        </View>

        <AppButton
          title={'Update'}
          onPress={() => {
            methodChangePassword();
          }}
          isLoading={loaderShow}
          marginTop={50}
          marginBottom={30}
        />
      </KeyboardScroll>
    </View>
  );
};

export default ChangePassword;
