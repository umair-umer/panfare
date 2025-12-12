import React, {useEffect, useRef, useState} from 'react';
import {
  BackHandler,
  Image,
  ImageBackground,
  Keyboard,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import styles from './styles';
import AppHeader from '../../../navigation/appHeader';
import imagePath from '../../../theme/imagePath';
import {KeyboardScroll} from '../../../component';
import AppInput from '../../../component/commonTextInputs';
import AppButton from '../../../component/commonButton';
import {ValidateForm} from '../../../utils/validation/validation';
import {createUserApi} from '../../../appRedux/actions/userSessionAction';
import {useDispatch, useSelector} from 'react-redux';

const CreateProfile = props => {
  const loaderShow = useSelector(state => state.loading.loadButton);

  const [selectImage, setSelectImage] = useState('');
  const bioRef = useRef(null);
  const dispatch = useDispatch();
  useEffect(() => {
    AppHeader({
      ...props,
      headerTitle: true,
      Title: 'Create Profile',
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
  const [profileFormData, setProfileFormData] = useState({
    name: '',
    bio: '',
    validators: {
      name: {
        type: 'name',
        error: '',
      },
      // bio: {
      //   type: 'bio',
      //   error: '',
      // },
    },
  });

  const methodCreateProfileRequest = (key, value) => {
    if (key == 'name') {
      if (value.length == 1 && value == ' ') {
        value = value.trim();
      }
      value = value.replace(/[^a-zA-Z ]/g, '');
    }
    let dic = {...profileFormData};
    dic[key] = value;
    if (dic.validators && dic.validators[key]) {
      dic.validators[key].error = '';
    }
    setProfileFormData(dic);
  };

  const createProfileUser = () => {
    if (profileFormData?.name?.length > 0) {
      profileFormData.name = profileFormData?.name?.trim();
    }
    let validForm = ValidateForm(profileFormData);

    setProfileFormData({...profileFormData}, validForm.value);

    if (validForm.status) {
      Keyboard.dismiss();
      let request = {...profileFormData};
      delete request.validators;
      let newFormData = new FormData();
      newFormData.append('name', request?.name);
      newFormData.append('bio', request?.bio);
      newFormData.append('type', 'create');
      if (selectImage) {
        newFormData.append('profile_picture', {
          uri: selectImage,
          name: 'test' + Math.floor(Date.now() / 1000) + '.jpeg',
          type: 'image/jpeg',
        });
      }
      dispatch(createUserApi(newFormData, props?.navigation));
    }
  };
  const chooseImage = () => {
    props.navigation.navigate('ImageController', {
      isCircle: true,
      onSuccess: res => {
        if (res.path) {
          setSelectImage(res.path);
        }
      },
    });
  };

  return (
    <View pointerEvents={loaderShow ? 'none' : 'auto'} style={styles.container}>
      <KeyboardScroll>
        <TouchableOpacity
          onPress={() => {
            chooseImage();
          }}
          activeOpacity={0.6}
          style={styles.image_view}>
          {selectImage ? (
            <View style={styles.profile_view}>
              <Image
                resizeMode="cover"
                style={styles.profile_img}
                source={{uri: selectImage}}
              />
            </View>
          ) : (
            <View style={styles.profile_Oneview}>
              <Image
                resizeMode="cover"
                style={styles.profile_oneimg}
                source={imagePath.userLogo}
              />
            </View>
          )}
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            chooseImage();
          }}
          activeOpacity={0.6}
          style={styles.view_edit}>
          <Image source={imagePath.editprofileblue} />
          <Text style={styles.text_add}>
            {selectImage ? 'Add New Photo' : 'Add Photo'}
          </Text>
        </TouchableOpacity>
        <AppInput
          label={'Name'}
          placeholder={'Enter name'}
          keyboardType={'default'}
          returnKeyType={'next'}
          marginTop={37}
          value={profileFormData.name}
          onPressEye={() => {
            setEmailToggle(!emilToggle);
          }}
          setFocus={() => {
            bioRef.current?.focus();
          }}
          onChangeText={value => {
            methodCreateProfileRequest('name', value);
          }}
          isErrorMsg={profileFormData.validators.name.error}
          maxLength={45}
        />
        <AppInput
          label={'Bio'}
          placeholder={'Enter bio'}
          keyboardType={'default'}
          returnKeyType={'next'}
          value={profileFormData.bio}
          getFocus={bioRef}
          onChangeText={value => {
            methodCreateProfileRequest('bio', value);
          }}
          // isErrorMsg={profileFormData.validators.bio.error}
          maxLength={250}
          multiline={true}
          height={160}
          paddingVertical={5}
          textAlignVertical
        />
        <Text
          style={{alignSelf: 'flex-end', marginHorizontal: 30, fontSize: 12}}>
          {profileFormData?.bio?.length + '/250'}
        </Text>
        <AppButton
          title={'Continue'}
          marginBottom={53}
          marginTop={10}
          onPress={() => {
            createProfileUser();
          }}
          isLoading={loaderShow}
        />
      </KeyboardScroll>
    </View>
  );
};
export default CreateProfile;
