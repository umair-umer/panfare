import React, {useEffect, useState} from 'react';
import {
  BackHandler,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import styles from './styles';
import imagePath from '../../../theme/imagePath';
import AppHeader from '../../../navigation/appHeader';
import AppInput from '../../../component/commonTextInputs';
import {KeyboardScroll} from '../../../component';
import AppButton from '../../../component/commonButton';
import ImageLoadView from '../../../utils/imageLoadView';
import {showToastMessage} from '../../../utils/Toast';
import {useDispatch, useSelector} from 'react-redux';
import {
  addDishApi,
  getChefSelectedCuisineListApi,
  sendToDishReducer,
} from '../../../appRedux/actions/dishSessionAction';
import CategoryPop from './categoryPop';
import Colors from '../../../theme/colors';
import {IMAGE_URL} from '../../../appRedux/apis/commonValue';
import {UPDATE_MY_DISH_LIST} from '../../../appRedux/constants/dishSessionType';

const AddDish = props => {
  const dispatch = useDispatch();
  const {myDishList} = useSelector(state => state.dishSession);
  const loaderShow = useSelector(state => state.loading.loadButton);
  const {DishDetail} = props?.route?.params ? props?.route?.params : false;
  const [isTextInputFocused, setTextInputFocused] = useState(false);
  const [showDropDown, setShowDropDown] = useState(false);
  const [keywordsArr, setKeywordsArr] = useState([]);
  const [keywordsText, setKeywordsText] = useState('');
  const [disImgArr, setDisImgArr] = useState([
    {id: 1, uri: ''},
    {id: 2, uri: ''},
    {id: 3, uri: ''},
  ]);
  const [mealDetail, setMealDetail] = useState({
    name: '',
    price: '',
    ingredients: '',
    description: '',
    category: '',
    estimated_time: '',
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
      headerTitle: true,
      Title: DishDetail?.id ? 'Update Meal' : 'Add New Meal',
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
  }, [loaderShow, DishDetail]);

  useEffect(() => {
    dispatch(getChefSelectedCuisineListApi());
  }, []);

  // set edit data to perview ----
  useEffect(() => {
    // console.log('DishDetail----------', DishDetail);
    if (DishDetail) {
      setMealDetail({
        ...mealDetail,
        name: DishDetail?.dish_name ? DishDetail?.dish_name : '',
        price: DishDetail?.price ? DishDetail?.price?.toString() : '',
        ingredients: DishDetail?.ingredients ? DishDetail?.ingredients : '',
        description: DishDetail?.description ? DishDetail?.description : '',
        category: DishDetail?.cuisinetype?.length
          ? DishDetail?.cuisinetype[0]
          : '',
        estimated_time: DishDetail?.estimated_time
          ? DishDetail?.estimated_time
          : '',
      });
      if (DishDetail?.dishimage?.length) {
        const images = DishDetail.dishimage.map((image, index) => ({
          id: index + 1,
          uri: IMAGE_URL + image.media,
        }));

        while (images.length < 3) {
          images.push({id: images.length + 1, uri: ''});
        }
        setDisImgArr(images);
      }
      if (
        Array.isArray(DishDetail?.dishkeywordlist) &&
        DishDetail?.dishkeywordlist?.length
      ) {
        let keywordItem = DishDetail?.dishkeywordlist?.map(i => {
          return i?.keyword;
        });
        setKeywordsArr(keywordItem);
      }
    }
  }, []);

  const handleBackButtonClick = () => {
    return true;
  };

  const methodSetMealValue = (key, value) => {
    if (key == 'name' || key == 'price' || key == 'ingredients') {
      value = value.replace(
        /([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g,
        '',
      );
    }
    if (key == 'price') {
      value = value.replace(/\s/g, '');
    }
    if (key == 'estimated_time') {
      value = value.replace(/[^0-9-]/g, '');
    }
    let dic = {...mealDetail};
    dic[key] = value;
    setMealDetail(dic);
  };

  //check add dish image validation
  const validateImages = () => {
    return disImgArr.some(img => img.uri !== '');
  };

  const methodAddDishReq = () => {
    if (!validateImages()) {
      showToastMessage('Please add at least one image.');
      return;
    } else if (!mealDetail?.name) {
      showToastMessage('Please enter dish name');
      return;
    } else if (!mealDetail?.price) {
      showToastMessage('Please enter price');
      return;
    } else if (!mealDetail?.ingredients) {
      showToastMessage('Please enter ingredients');
      return;
    } else if (!mealDetail?.estimated_time) {
      showToastMessage('Please enter estimated time');
      return;
    } else if (!mealDetail?.category?.id) {
      showToastMessage('Please enter cuisine type');
      return;
    } else if (!keywordsArr?.length) {
      showToastMessage('Please enter keywords');
      return;
    } else if (!mealDetail?.description) {
      showToastMessage('Please enter description');
      return;
    }
    let newFormData = new FormData();
    if (DishDetail?.id) {
      newFormData.append('dish_id', DishDetail?.id);
    }
    newFormData.append('dish_name', mealDetail?.name);
    newFormData.append('price', mealDetail?.price);
    newFormData.append('ingredients', mealDetail?.ingredients);
    newFormData.append('category_id', mealDetail?.category?.id);
    newFormData.append('description', mealDetail?.description);
    newFormData.append('estimated_time', mealDetail?.estimated_time);
    newFormData.append('keyword', JSON.stringify(keywordsArr));
    disImgArr?.length &&
      disImgArr?.map(item => {
        if (item?.uri) {
          newFormData.append('dish_image[]', {
            uri: item?.uri,
            name: 'test' + Math.floor(Date.now() / 1000) + '.jpeg',
            type: 'image/jpeg',
          });
        }
      });

    // console.log('newFormData====', JSON.stringify(newFormData));
    dispatch(addDishApi(newFormData, DishDetail?.id ? 'Edit' : '')).then(
      res => {
        if (res) {
          if (props?.route?.params?.methodAddDishCb) {
            props?.route?.params?.methodAddDishCb(true);
          }
          if (DishDetail?.id) {
            let tempArr = [...myDishList];
            let indxDish = tempArr?.findIndex(i => i?.id == DishDetail?.id);
            if (indxDish != -1) {
              tempArr[indxDish] = res?.data;
            }
            dispatch(sendToDishReducer(UPDATE_MY_DISH_LIST, tempArr));
          }
          props.navigation.goBack();
        }
      },
    );
  };

  const chooseImage = (idx, type) => {
    props.navigation.navigate('ImageController', {
      isCircle: true,
      onSuccess: res => {
        if (res.path) {
          let tempArr = [...disImgArr];
          if (type == 'edit') {
            tempArr[idx].uri = res.path;
          } else {
            const emptyIndex = tempArr.findIndex(img => img.uri === '');
            if (emptyIndex !== -1) {
              tempArr[emptyIndex].uri = res.path;
            }
          }
          setDisImgArr(tempArr);
        }
      },
    });
  };

  const removeImage = idx => {
    let tempArr = [...disImgArr];
    tempArr.splice(idx, 1); // Remove the item at the specified index
    tempArr.push({id: disImgArr.length + 1, uri: ''}); // Add a new empty item at the end

    // Shift the subsequent images forward to fill the gap
    for (let i = idx; i < tempArr.length - 1; i++) {
      if (tempArr[i].uri === '' && tempArr[i + 1].uri !== '') {
        tempArr[i].uri = tempArr[i + 1].uri;
        tempArr[i + 1].uri = '';
      }
    }

    setDisImgArr(tempArr);
  };

  const methodAddImageRender = () => {
    return (
      <View style={styles.view_row}>
        {disImgArr?.map((item, i) => {
          return (
            <View key={i}>
              {item?.uri != '' || item?.uri ? (
                <ImageLoadView
                  source={{uri: item?.uri}}
                  style={styles.selected_img}
                  resizeMode="cover"
                />
              ) : (
                <View style={styles.view_placeholder}>
                  <Image
                    source={imagePath.defaultAdd}
                    resizeMode="contain"
                    style={styles.imh_place}
                  />
                </View>
              )}
              <TouchableOpacity
                onPress={() => {
                  if (item?.uri != '' || item?.uri) {
                    chooseImage(i, 'edit');
                  } else {
                    chooseImage(i, 'add');
                  }
                }}
                style={styles.view_add}
                activeOpacity={0.6}>
                <Image
                  source={
                    item?.uri != '' || item?.uri
                      ? imagePath.editDish
                      : imagePath.add_dish
                  }
                  resizeMode="contain"
                  style={styles.img_add}
                />
              </TouchableOpacity>
              {item?.uri != '' || item?.uri ? (
                <TouchableOpacity
                  activeOpacity={0.6}
                  onPress={() => {
                    removeImage(i);
                  }}
                  style={styles.view_cross}>
                  <Image
                    source={imagePath.cross}
                    style={styles.img_add}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              ) : (
                <></>
              )}
            </View>
          );
        })}
      </View>
    );
  };

  const methodAddKeyWord = () => {
    let tempArr = [...keywordsArr];
    if (keywordsText) {
      tempArr?.push(keywordsText);
    }
    setKeywordsArr(tempArr);
    setKeywordsText('');
  };
  return (
    <View pointerEvents={loaderShow ? 'none' : 'auto'} style={styles.container}>
      <KeyboardScroll>
        {methodAddImageRender()}
        <Text style={styles.text_title}>Dish Details</Text>
        <AppInput
          label={'Name'}
          placeholder={'Enter dish name'}
          keyboardType={'default'}
          returnKeyType={'next'}
          value={mealDetail?.name}
          onChangeText={text => {
            methodSetMealValue('name', text);
          }}
          maxLength={50}
        />
        <Text style={styles.text_cuisine}>Cuisine Type</Text>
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
                color: mealDetail?.category?.title
                  ? Colors.secondary.DARK_BLACK
                  : Colors.secondary.DARK_GRAY,
              },
            ]}>
            {mealDetail?.category?.title
              ? mealDetail?.category?.title
              : 'Select'}
          </Text>
          <Image
            source={imagePath.leftArrow}
            resizeMode="contain"
            style={styles.img_down}
          />
        </TouchableOpacity>
        <AppInput
          sign={'$'}
          label={'Price'}
          placeholder={'00.00'}
          keyboardType={'numeric'}
          returnKeyType={'next'}
          value={mealDetail?.price}
          onChangeText={text => {
            if (text?.length == 1 && text == '0') {
              text = '';
            }
            methodSetMealValue('price', text);
          }}
          maxLength={8}
        />
        <AppInput
          label={'Ingredients'}
          placeholder={'Enter ingredients'}
          keyboardType={'default'}
          returnKeyType={'next'}
          value={mealDetail?.ingredients}
          onChangeText={text => {
            methodSetMealValue('ingredients', text);
          }}
          maxLength={50}
        />

        <Text style={styles.text_cuisine}>Estimated Completion Time</Text>

        <View
          style={[
            styles.view_input,
            {
              borderWidth: isTextInputFocused ? 1 : 0,
              borderColor: Colors.secondary.LIGHT_GRAY,
            },
          ]}>
          <TextInput
            placeholder={'00-00'}
            keyboardType={'default'}
            returnKeyType={'next'}
            value={mealDetail?.estimated_time}
            onChangeText={text => {
              methodSetMealValue('estimated_time', text);
            }}
            maxLength={10}
            style={[
              styles.text_input,
              {flex: 1, color: Colors.secondary.DARK_BLACK},
            ]}
            onBlur={() => setTextInputFocused(false)}
            onFocus={() => setTextInputFocused(true)}
          />
          <Text style={styles.text_input}>Min</Text>
        </View>

        <AppInput
          label={'Keywords'}
          placeholder={'Enter Keywords'}
          keyboardType={'default'}
          returnKeyType={'done'}
          value={keywordsText}
          onChangeText={text => {
            text = text.replace(
              /([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g,
              '',
            );

            if (text?.length == 1) {
              text = text.replace(/\s/g, '');
            }
            setKeywordsText(text);
          }}
          maxLength={60}
          setFocus={methodAddKeyWord}
          rightIcon={keywordsText ? imagePath.right_arrow : false}
          onPressEye={methodAddKeyWord}
        />

        <View style={styles.view_flx}>
          {keywordsArr?.length ? (
            keywordsArr?.map((item, i) => {
              return (
                <View key={i} style={styles.view_key}>
                  <Text style={styles.text_key}>{item}</Text>
                  <TouchableOpacity
                    activeOpacity={0.6}
                    onPress={() => {
                      let tempArr = [...keywordsArr];
                      tempArr?.splice(i, 1);
                      setKeywordsArr(tempArr);
                    }}>
                    <Image
                      source={imagePath.cross}
                      resizeMode="contain"
                      style={styles.img_cross}
                    />
                  </TouchableOpacity>
                </View>
              );
            })
          ) : (
            <></>
          )}
        </View>
        <AppInput
          label={'Description'}
          placeholder={'Enter Here...'}
          keyboardType={'default'}
          returnKeyType={'done'}
          value={mealDetail?.description}
          onChangeText={text => {
            methodSetMealValue('description', text);
          }}
          maxLength={250}
          multiline={true}
          height={160}
          paddingVertical={5}
          textAlignVertical
        />
        <Text
          style={{alignSelf: 'flex-end', marginHorizontal: 30, fontSize: 12}}>
          {mealDetail?.description?.length + '/250'}
        </Text>
        <AppButton
          title={DishDetail ? 'Update' : 'Confirm'}
          onPress={() => {
            methodAddDishReq();
          }}
          isLoading={loaderShow}
          marginTop={30}
          marginBottom={30}
          width={'88%'}
        />
        <CategoryPop
          visible={showDropDown}
          onCancel={() => setShowDropDown(false)}
          confirm={res => {
            setShowDropDown(false);
            methodSetMealValue('category', res);
          }}
          data={mealDetail?.category}
        />
      </KeyboardScroll>
    </View>
  );
};

export default AddDish;
