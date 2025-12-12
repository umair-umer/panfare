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
import {
  createUserApi,
  getCuisineListApi,
} from '../../../appRedux/actions/userSessionAction';
import {useDispatch, useSelector} from 'react-redux';
import ImageLoadView from '../../../utils/imageLoadView';
import {IMAGE_URL} from '../../../appRedux/apis/commonValue';
import DropDown from '../../../component/dropDown';
import Colors from '../../../theme/colors';
import {showToastMessage} from '../../../utils/Toast';
const EditProfile = props => {
  const userData = useSelector(state => state.session.userData);
  const loaderShow = useSelector(state => state.loading.loadButton);
  const [showDropDown, setShowDropDown] = useState(false);
  const [cuisine, setCuisine] = useState([]);
  const [selectImage, setSelectImage] = useState({
    path: '',
    custom: false,
  });
  const dispatch = useDispatch();

  const [profileFormData, setProfileFormData] = useState({
    email: '',
    name: '',
    phone_number: '',
    country_code: '+1',
    bio: '',
    validators: {
      name: {
        type: 'name',
        error: '',
      },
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
      headerTitle: true,
      Title: 'Edit Profile',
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
    if (userData?.is_chef == 1 && userData?.is_chef_available) {
      dispatch(getCuisineListApi());
    }
  }, []);

  useEffect(() => {
    setProfileFormData({
      ...profileFormData,
      email: userData?.email,
      name: userData?.name ? userData?.name : '',
      country_code: userData?.country_code,
      phone_number: JSON.stringify(userData?.phone_number),
      bio: userData?.bio ? userData?.bio : '',
    });
    setSelectImage({
      ...selectImage,
      path: IMAGE_URL + userData?.profile_picture,
      custom: false,
    });
    if (
      userData?.chefcauisine?.length &&
      userData?.is_chef == 1 &&
      userData?.is_chef_available
    ) {
      const transformedArray = userData?.chefcauisine.map(
        item => item.cuisinetype,
      );
      setCuisine(transformedArray);
    }
  }, [userData]);

  const handleBackButtonClick = () => {
    return true;
  };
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

      if (
        userData?.is_chef == 1 &&
        userData?.is_chef_available &&
        !cuisine?.length
      ) {
        showToastMessage('Please select a cuisine type');
        return;
      }

      let cuisineIds = cuisine?.length
        ? cuisine?.map(item => {
            return item?.id;
          })
        : [];

      let newFormData = new FormData();
      if (userData?.is_chef == 1 && userData?.is_chef_available) {
        newFormData.append('cuisine_id', JSON.stringify(cuisineIds));
      }
      newFormData.append('name', request?.name);
      newFormData.append('email', request?.email);
      newFormData.append('bio', request?.bio);
      newFormData.append('type', 'update');
      if (selectImage && selectImage?.path && selectImage?.custom) {
        newFormData.append('profile_picture', {
          uri: selectImage?.path,
          name: 'test' + Math.floor(Date.now() / 1000) + '.jpeg',
          type: 'image/jpeg',
        });
      }
      dispatch(createUserApi(newFormData, props?.navigation, 'update'));
    }
  };
  const chooseImage = () => {
    props.navigation.navigate('ImageController', {
      isCircle: true,
      onSuccess: res => {
        if (res.path) {
          setSelectImage({...selectImage, path: res.path, custom: true});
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
          {selectImage && selectImage?.path ? (
            <View style={styles.profile_view}>
              <ImageLoadView
                resizeMode="cover"
                style={styles.profile_img}
                source={{uri: selectImage?.path}}
              />
            </View>
          ) : userData?.name ? (
            <View style={styles.view_name_img}>
              <Text style={styles.userName}>
                {userData?.name?.charAt(0)?.toUpperCase()}
              </Text>
            </View>
          ) : (
            <View style={styles.profile_Oneview}>
              <Image
                resizeMode="cover"
                style={styles.profile_oneimg}
                source={imagePath.profileTab}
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
            {selectImage?.path ? 'Add New Photo' : 'Add Photo'}
          </Text>
        </TouchableOpacity>
        <AppInput
          label={'Name'}
          placeholder={'Enter name'}
          keyboardType={'default'}
          returnKeyType={'next'}
          value={profileFormData.name}
          onChangeText={value => {
            methodCreateProfileRequest('name', value);
          }}
          isErrorMsg={profileFormData.validators.name.error}
          maxLength={45}
          marginTop={37}
        />
        <AppInput
          label={'Phone Number'}
          placeholder={'Enter phone number'}
          keyboardType={'numeric'}
          returnKeyType={'next'}
          value={profileFormData.phone_number}
          onChangeText={value => {
            methodCreateProfileRequest('phone_number', value);
          }}
          isErrorMsg={profileFormData.validators.phone_number.error}
          maxLength={15}
          pressCountryCode={() => {
            // setModalVisibleCode(true);
          }}
          countryCode={profileFormData?.country_code}
          editable={false}
        />
        <AppInput
          label={'Email'}
          placeholder={'Enter email'}
          keyboardType={'default'}
          returnKeyType={'next'}
          value={profileFormData.email}
          onChangeText={value => {
            methodCreateProfileRequest('email', value);
          }}
          maxLength={50}
          editable={false}
        />
        {userData?.is_chef == 1 && userData?.is_chef_available ? (
          <>
            <Text style={[styles.cuisineText, {marginTop: 8}]}>
              Cuisine Type
            </Text>
            <TouchableOpacity
              onPress={() => {
                setShowDropDown(true);
              }}
              activeOpacity={0.6}
              style={styles.view_input}>
              <Text
                numberOfLines={2}
                style={[
                  styles.text_input,
                  {
                    color: cuisine?.title
                      ? Colors.secondary.DARK_BLACK
                      : Colors.secondary.DARK_GRAY,
                  },
                ]}>
                {'Select'}
              </Text>
              <Image
                source={imagePath.leftArrow}
                resizeMode="contain"
                style={styles.img_down}
              />
            </TouchableOpacity>
            <View style={styles.view_cuisine_row}>
              {cuisine?.length ? (
                cuisine?.map((item, i) => {
                  return (
                    <View key={i}>
                      <View style={styles.view_cuisine}>
                        <Text style={styles.text_cuisine}>{item?.title}</Text>
                      </View>
                      <TouchableOpacity
                        activeOpacity={0.6}
                        onPress={() => {
                          let tempArr = [...cuisine];
                          tempArr?.splice(i, 1);
                          setCuisine(tempArr);
                        }}
                        style={styles.view_cancel}>
                        <Image
                          source={imagePath.cross}
                          style={styles.img_delete}
                          resizeMode="contain"
                        />
                      </TouchableOpacity>
                    </View>
                  );
                })
              ) : (
                <></>
              )}
            </View>
          </>
        ) : (
          <></>
        )}
        <AppInput
          label={'Bio'}
          placeholder={'Enter bio'}
          keyboardType={'default'}
          returnKeyType={'next'}
          value={profileFormData.bio}
          // getFocus={bioRef}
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
          title={'Update'}
          marginBottom={30}
          marginTop={30}
          onPress={() => {
            createProfileUser();
          }}
          isLoading={loaderShow}
        />
        <DropDown
          visible={showDropDown}
          onCancel={() => setShowDropDown(false)}
          confirm={res => {
            setShowDropDown(false);
            setCuisine(res);
          }}
          data={cuisine}
        />
      </KeyboardScroll>
    </View>
  );
};
export default EditProfile;
