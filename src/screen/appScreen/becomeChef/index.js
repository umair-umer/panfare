import {
  View,
  Text,
  TouchableOpacity,
  Image,
  TextInput,
  BackHandler,
  Keyboard,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import AppHeader from '../../../navigation/appHeader';
import imagePath from '../../../theme/imagePath';
import styles from './styles';
import ImageLoadView from '../../../utils/imageLoadView';
import DropDown from '../../../component/dropDown';
import Colors from '../../../theme/colors';
import AppButton from '../../../component/commonButton';
import {IMAGE_URL} from '../../../appRedux/apis/commonValue';
import {KeyboardScroll} from '../../../component';
import {
  createChefApi,
  getCuisineListApi,
} from '../../../appRedux/actions/userSessionAction';
import {showToastMessage} from '../../../utils/Toast';

const BecomeChef = props => {
  const dispatch = useDispatch();
  const {WhereFrom} = props?.route?.params ? props?.route?.params : false;
  const loaderShow = useSelector(state => state.loading.loadButton);
  const userData = useSelector(state => state.session.userData);

  const [selectImage, setSelectImage] = useState({
    path: '',
    custom: false,
  });
  const [selectDocId, setSelectDocId] = useState('');
  const [selectDocBackId, setSelectDocBackId] = useState('');
  const [showDropDown, setShowDropDown] = useState(false);
  const [cuisine, setCuisine] = useState([]);
  const [bio, setBio] = useState('');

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
      headerTitle: true,
      Title: 'Become a Chef',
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

  useEffect(() => {
    dispatch(getCuisineListApi());
  }, []);

  useEffect(() => {
    setSelectImage({
      ...selectImage,
      path: IMAGE_URL + userData?.profile_picture,
      custom: false,
    });
  }, [userData]);

  const chooseImage = type => {
    props.navigation.navigate('ImageController', {
      isCircle: true,
      onSuccess: res => {
        if (res.path) {
          if (type == 'scan_id') {
            setSelectDocId(res.path);
          } else if (type == 'scan_back_id') {
            setSelectDocBackId(res.path);
          } else {
            setSelectImage({...selectImage, path: res.path, custom: true});
          }
        }
      },
    });
  };
  const createChefProfile = () => {
    if (!cuisine?.length) {
      showToastMessage('Please select a cuisine type');
      return;
    }
    if (!selectDocId) {
      showToastMessage('Please upload the front-side image of your id.');
      return;
    }
    if (!selectDocBackId) {
      showToastMessage('Please upload the back-side image of your id.');
      return;
    }
    let cuisineIds = cuisine?.length
      ? cuisine?.map(item => {
          return item?.id;
        })
      : [];
    Keyboard.dismiss();
    let newFormData = new FormData();
    newFormData.append('cuisine_id', JSON.stringify(cuisineIds));
    newFormData.append('bio', bio);
    if (selectImage && selectImage?.path && selectImage?.custom) {
      newFormData.append('profile_picture', {
        uri: selectImage?.path,
        name: 'test' + Math.floor(Date.now() / 1000) + '.jpeg',
        type: 'image/jpeg',
      });
    }
    if (selectDocId) {
      newFormData.append('document_id', {
        uri: selectDocId,
        name: 'test' + Math.floor(Date.now() / 1000) + '.jpeg',
        type: 'image/jpeg',
      });
    }
    if (selectDocBackId) {
      newFormData.append('document_back_id', {
        uri: selectDocBackId,
        name: 'test' + Math.floor(Date.now() / 1000) + '.jpeg',
        type: 'image/jpeg',
      });
    }
    // console.log('newFormData========',JSON.stringify(newFormData));
    dispatch(createChefApi(newFormData, props?.navigation, WhereFrom));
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
          {selectImage?.path ? (
            <View style={styles.profile_view}>
              <ImageLoadView
                resizeMode="cover"
                style={styles.profile_img}
                source={{uri: selectImage?.path}}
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
            {selectImage?.path ? 'Add New Photo' : 'Add Photo'}
          </Text>
        </TouchableOpacity>
        <Text style={[styles.cuisineText, {marginTop: 40}]}>Cuisine Type</Text>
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
        <Text style={styles.cuisineText}>Bio</Text>

        <TextInput
          placeholder="Enter Bio"
          placeholderTextColor={Colors.secondary.DARK_GRAY}
          style={styles.bioInput}
          multiline={true}
          value={bio}
          onChangeText={text => {
            if (text?.length == 1) {
              text = text?.trim();
            }
            setBio(text);
          }}
          maxLength={250}
        />
        <Text
          style={{alignSelf: 'flex-end', marginHorizontal: 30, fontSize: 12}}>
          {bio?.length + '/250'}
        </Text>

        <View style={styles.view_id}>
          <View style={styles.view_doc_type}>
            <Text style={styles.text_type}>Front side</Text>
            <TouchableOpacity
              onPress={() => {
                if (selectDocId == '') {
                  chooseImage('scan_id');
                }
              }}
              activeOpacity={0.6}
              style={[
                styles.scanButton,
                {
                  borderWidth: selectDocId ? 0 : 1,
                },
              ]}>
              {selectDocId ? (
                <>
                  <Image
                    resizeMode="cover"
                    source={{uri: selectDocId}}
                    style={styles.doc_img}
                  />
                  <TouchableOpacity
                    activeOpacity={0.6}
                    onPress={() => {
                      setSelectDocId('');
                    }}
                    style={styles.view_cross}>
                    <Image
                      source={imagePath.cross}
                      resizeMode="contain"
                      style={styles.img_cancel}
                    />
                  </TouchableOpacity>
                </>
              ) : (
                <>
                  <Image
                    source={imagePath.barcode}
                    resizeMode="contain"
                    style={styles.scanImg}
                  />
                  <Text style={styles.scanText}>Scan ID</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
          <View style={{width: 10}} />

          <View style={styles.view_doc_type}>
            <Text style={styles.text_type}>Back side</Text>
            <TouchableOpacity
              onPress={() => {
                if (selectDocBackId == '') {
                  chooseImage('scan_back_id');
                }
              }}
              activeOpacity={0.6}
              style={[
                styles.scanButton,
                {
                  borderWidth: selectDocBackId ? 0 : 1,
                },
              ]}>
              {selectDocBackId ? (
                <>
                  <Image
                    resizeMode="cover"
                    source={{uri: selectDocBackId}}
                    style={styles.doc_img}
                  />
                  <TouchableOpacity
                    activeOpacity={0.6}
                    onPress={() => {
                      setSelectDocBackId('');
                    }}
                    style={styles.view_cross}>
                    <Image
                      source={imagePath.cross}
                      resizeMode="contain"
                      style={styles.img_cancel}
                    />
                  </TouchableOpacity>
                </>
              ) : (
                <>
                  <Image
                    source={imagePath.barcode}
                    resizeMode="contain"
                    style={styles.scanImg}
                  />
                  <Text style={styles.scanText}>Scan ID</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        </View>
        <AppButton
          title="Submit"
          marginTop={5}
          marginBottom={30}
          onPress={() => {
            createChefProfile();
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

export default BecomeChef;
