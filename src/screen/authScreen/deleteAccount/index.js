import React, {useState, useEffect} from 'react';
import {
  BackHandler,
  Image,
  ImageBackground,
  Keyboard,
  SafeAreaView,
  Text,
  View,
} from 'react-native';
import imagePath from '../../../theme/imagePath';
import styles from './styles';
import AppInput from '../../../component/commonTextInputs';
import Colors from '../../../theme/colors';
import {DEVICE_INFO} from '../../../utils/helper';
import AppButton from '../../../component/commonButton';
import {ValidateForm} from '../../../utils/validation/validation';
import DeleteModal from './deleteModal';
import {KeyboardScroll} from '../../../component';
import {deleteAccountApi} from '../../../appRedux/actions/userSessionAction';
import {useDispatch, useSelector} from 'react-redux';
import AppHeader from '../../../navigation/appHeader';
import {useHeaderHeight} from '@react-navigation/elements';

const DeleteAccount = props => {
  const loaderShow = useSelector(state => state.loading.loadButton);
  const dispatch = useDispatch();

  const [eyeToggle, setEyeToggle] = useState(true);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [confirmData, setConfirmData] = useState('');

  const [deleteReq, setDeleteRequest] = useState({
    password: '',
    ...DEVICE_INFO,
    validators: {
      password: {
        type: 'password',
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
      Title: 'Delete Account',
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
  const methodSetupDeleteRequest = (key, value) => {
    if (key == 'password' || key == 'email') {
      value = value.replace(
        /([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g,
        '',
      );
    }
    if (key == 'password' || key == 'email') {
      value = value.replace(/\s/g, '');
    }
    let dic = {...deleteReq};
    dic[key] = value;
    if (dic.validators && dic.validators[key]) {
      dic.validators[key].error = '';
    }
    setDeleteRequest(dic);
  };
  const DeleteUser = async () => {
    let validForm = ValidateForm(deleteReq);
    setDeleteRequest({...deleteReq}, validForm.value);
    if (validForm.status) {
      Keyboard.dismiss();
      let dic = {...deleteReq};
      delete dic.validators;
      setConfirmData(dic);
      setDeleteModalVisible(true);
    }
  };
  const methodDeleteAccount = () => {
    let data = {
      ...confirmData,
    };
    dispatch(deleteAccountApi(data));
  };
  return (
    <View pointerEvents={loaderShow ? 'none' : 'auto'} style={styles.container}>
      <KeyboardScroll>
        <Image
          resizeMode="contain"
          source={imagePath.logo}
          style={[styles.logo_img, {marginTop: 40}]}
        />
        <Text style={styles.password_text} numberOfLines={2}>
          Enter your password {'\n'}to delete your account
        </Text>

        <AppInput
          marginTop={50}
          label={'Password'}
          placeholder={'Enter password'}
          rightIcon={eyeToggle ? imagePath.eyeOpen : imagePath.eyeClose}
          onPressEye={() => {
            setEyeToggle(!eyeToggle);
          }}
          returnKeyType={'done'}
          keyboardType={'default'}
          value={deleteReq.password}
          onChangeText={value => {
            methodSetupDeleteRequest('password', value);
          }}
          secureTextEntry={eyeToggle}
          isErrorMsg={deleteReq.validators.password.error}
          maxLength={16}
        />
        <AppButton
          title={'Delete Account'}
          onPress={() => DeleteUser()}
          isLoading={loaderShow}
          marginTop={'40%'}
          marginBottom={30}
        />
      </KeyboardScroll>

      <DeleteModal
        visible={deleteModalVisible}
        onCancel={() => {
          setDeleteModalVisible(false);
        }}
        onConfirm={() => {
          setDeleteModalVisible(false);
          methodDeleteAccount();
        }}
      />
    </View>
  );
};
export default DeleteAccount;
