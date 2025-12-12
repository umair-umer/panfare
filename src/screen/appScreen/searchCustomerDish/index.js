import React, {useEffect, useState, useRef} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  RefreshControl,
  ActivityIndicator,
  Keyboard,
  TextInput,
} from 'react-native';
import imagePath from '../../../theme/imagePath';
import styles from './styles';
import ImageLoadView from '../../../utils/imageLoadView';
import {IMAGE_URL} from '../../../appRedux/apis/commonValue';
import {
  addCartMyDishApi,
  getCustomerDishListApi,
} from '../../../appRedux/actions/dishSessionAction';
import {useDispatch, useSelector} from 'react-redux';
import PagingLoader from '../../../component/PagingLoader';
import Colors from '../../../theme/colors';
import DescriptionModal from '../../../component/DescriptionModal';
import CuisineFilter from '../../../component/CuisineFilter';
import {getNotchHeight, methodShowGuestUserPopUp} from '../../../utils/helper';
import CustomAlert from '../../../component/CustomAlert';
let searchTime = null;
const SearchCustomerDish = props => {
  const dispatch = useDispatch();
  const {cartChefDetail} = useSelector(state => state.dishSession);
  const {chefDetail} = props?.route?.params ? props?.route?.params : false;
  const [select, setSelect] = useState(-1);
  const [descriptionModal, setDescriptionModal] = useState(false);
  const [cuisineArr, setCuisineArr] = useState([{id: -1, title: 'All'}]);
  const [dishListArr, setDishListArr] = useState([]);
  const [detailCustomerDish, setDetailCustomerDish] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchDish, setSearchDish] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [refreshing, setRefreshing] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [lastPageCount, setLastPageCount] = useState(0);
  const [alertVisible, setAlertVisible] = useState({
    visible: false,
    type: '',
    dishId: 0,
  });

  useEffect(() => {
    if (chefDetail?.chefcauisine?.length) {
      const transformedArray = chefDetail?.chefcauisine.map(
        item => item.cuisinetype,
      );
      let tempArr = [...transformedArray];
      tempArr?.unshift({id: -1, title: 'All'});
      setCuisineArr(tempArr);
    }
    setIsLoading(true);
    methodCustomerDishListApi();
    return () => {
      searchTime = null;
    };
  }, []);

  const methodCustomerDishListApi = (page = 1, cuisine = '', text = '') => {
    let request = {
      page: page,
      cuisine_id: cuisine == -1 ? '' : cuisine,
      chef_id: chefDetail?.id,
      keyword: text,
    };
    dispatch(getCustomerDishListApi(request)).then(res => {
      if (res && res?.data) {
        if (page == 1) {
          setDishListArr([]);
          setDishListArr(res?.data?.data);
          setLastPageCount(res?.data?.last_page);
        } else {
          setDishListArr([...dishListArr, ...res?.data?.data]);
          setLastPageCount(res?.data?.last_page);
        }
      }
      setIsLoading(false);
      setRefreshing(false);
      setIsPageLoading(false);
      setSearchLoading(false);
    });
  };

  const methodFilterWithCuisine = id => {
    if (select == id) {
      return;
    }
    setDishListArr([]);
    setIsLoading(true);
    setSelect(id);
    setCurrentPage(1);
    methodCustomerDishListApi(1, id, searchDish);
  };

  const onScroll = () => {
    if (!isPageLoading && !refreshing && currentPage < lastPageCount) {
      setIsPageLoading(true);
      methodCustomerDishListApi(currentPage + 1, select, searchDish);
      setCurrentPage(currentPage + 1);
    }
  };

  const onRefresh = () => {
    setIsLoading(false);
    setRefreshing(true);
    setCurrentPage(1);
    methodCustomerDishListApi(1, select, searchDish);
  };

  const methodSearchKey = text => {
    setSearchDish(text);
    if (text == ' ') {
      return;
    }
    setSearchLoading(true);
    if (searchTime) {
      clearTimeout(searchTime);
    }
    searchTime = setTimeout(() => {
      setCurrentPage(1);
      methodCustomerDishListApi(1, select, text);
    }, 1000);
  };
  const methodClearSearch = () => {
    setSearchLoading(true);
    setSearchDish('');
    setCurrentPage(1);
    methodCustomerDishListApi(1, select, '');
    Keyboard.dismiss();
  };
  const methodAddItemInCart = (id, type, status = '') => {
    if (global.guestUser) {
      setDescriptionModal(false);
      methodShowGuestUserPopUp(dispatch);
      return;
    }

    if (
      cartChefDetail &&
      cartChefDetail?.chef_id != chefDetail?.id &&
      status != 'Agree'
    ) {
      setDescriptionModal(false);
      setAlertVisible({visible: true, type: type, dishId: id});
      return;
    }

    let request = {
      dish_id: id,
      quantity: 1,
      type: type,
      chef_id: chefDetail?.id,
    };
    dispatch(addCartMyDishApi(request)).then(res => {
      if (res) {
        let tempArr = [...dishListArr];
        let dishIdx = tempArr?.findIndex(item => item?.id == id);
        if (dishIdx != -1) {
          tempArr[dishIdx].cartitem = res?.data;
        }
        setDishListArr(tempArr);
        // update perv item count -----------
        if (props?.route?.params?.methodCallBack) {
          props?.route?.params?.methodCallBack(res?.data, id);
        }
      }
    });
  };
  const DishRenderItem = ({item}) => {
    return (
      <TouchableOpacity
        onPress={() => {
          setDetailCustomerDish(item);
          setDescriptionModal(true);
        }}
        activeOpacity={0.6}
        style={styles.renderView}>
        {item?.dishimage?.length ? (
          <ImageLoadView
            source={{uri: IMAGE_URL + item?.dishimage[0]?.media}}
            resizeMode="cover"
            style={styles.listImg}
          />
        ) : (
          <Image
            source={imagePath.placeholder}
            resizeMode="cover"
            style={styles.listImg}
          />
        )}
        <View style={{flex: 1, marginLeft: 11}}>
          <View style={styles.dishNameView}>
            <Text style={styles.dishNameText}>
              {item?.cuisinetype?.length ? item?.cuisinetype[0]?.title : ''}
            </Text>
          </View>
          <Text style={styles.dishTypeText}>{item?.dish_name}</Text>
          <Text style={styles.moreText}>
            {item?.description ? item?.description.slice(0, 70) : ''}
            {item?.description?.length > 70 ? (
              <Text style={styles.text_more}> ...more</Text>
            ) : (
              <></>
            )}
          </Text>
          <View style={styles.addView}>
            <Text style={styles.priceText}>{`$${item?.price}`}</Text>
            {!item?.cartitem || !item?.cartitem?.quantity ? (
              <TouchableOpacity
                activeOpacity={0.6}
                onPress={() => {
                  methodAddItemInCart(item?.id, 'increase');
                }}
                style={styles.addButton}>
                <Text style={styles.addText}>Add</Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.addButton}>
                <TouchableOpacity
                  hitSlop={{left: 5, right: 5, top: 5, bottom: 5}}
                  onPress={() => {
                    if (item?.cartitem?.quantity) {
                      methodAddItemInCart(item?.id, 'decrease');
                    }
                  }}
                  activeOpacity={0.6}>
                  <Text style={[styles.addSign, {marginBottom: 2}]}>-</Text>
                </TouchableOpacity>
                <Text style={[styles.addText, {marginHorizontal: 8}]}>
                  {item?.cartitem?.quantity ? item?.cartitem?.quantity : 0}
                </Text>
                <TouchableOpacity
                  hitSlop={{left: 5, right: 5, top: 5, bottom: 5}}
                  onPress={() => {
                    methodAddItemInCart(item?.id, 'increase');
                  }}
                  activeOpacity={0.6}>
                  <Text style={styles.addSign}>+</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  };
  const emptyComponent = () => {
    return (
      !isLoading && (
        <View style={styles.view_empty}>
          <Text style={styles.text_empty}>No Data found</Text>
        </View>
      )
    );
  };
  return (
    <View style={styles.container}>
      <View style={[styles.view_header, {marginTop: getNotchHeight()}]}>
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => {
            props.navigation.goBack();
          }}>
          <Image
            source={imagePath.backIcon}
            resizeMode="contain"
            style={styles.img_back}
          />
        </TouchableOpacity>
        <View style={styles.inputView}>
          <Image
            source={imagePath.searchImg}
            resizeMode="contain"
            style={styles.searchImg}
          />
          <TextInput
            placeholder="Search..."
            placeholderTextColor={Colors.secondary.WHITE_GOST}
            style={styles.text_search}
            value={searchDish}
            onChangeText={text => {
              if (text?.length == 1) {
                text = text?.trim();
              }
              methodSearchKey(text);
            }}
          />
          {searchLoading ? (
            <ActivityIndicator size={'small'} color={Colors.primary.BLACK} />
          ) : (
            <>
              {searchDish ? (
                <TouchableOpacity
                  activeOpacity={0.6}
                  onPress={() => {
                    methodClearSearch();
                  }}>
                  <Image
                    source={imagePath.cross}
                    resizeMode="contain"
                    style={styles.img_cross}
                  />
                </TouchableOpacity>
              ) : (
                <></>
              )}
            </>
          )}
        </View>
      </View>
      <CuisineFilter
        cuisineArr={cuisineArr}
        select={select}
        setSelect={methodFilterWithCuisine}
      />

      <FlatList
        data={dishListArr}
        renderItem={DishRenderItem}
        keyExtractor={(item, index) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          isLoading && (
            <ActivityIndicator size={'large'} color={Colors.primary.BLACK} />
          )
        }
        ListEmptyComponent={emptyComponent()}
        contentContainerStyle={{flexGrow: 1}}
        onEndReached={onScroll}
        onEndReachedThreshold={0.8}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListFooterComponent={
          <View style={{marginBottom: 10}}>
            {isPageLoading && <PagingLoader />}
          </View>
        }
      />
      {descriptionModal && (
        <DescriptionModal
          visible={descriptionModal}
          onCancel={() => {
            setDescriptionModal(false);
          }}
          detail={detailCustomerDish}
          onAddItem={() => {
            methodAddItemInCart(detailCustomerDish?.id, 'increase');
          }}
        />
      )}
      <CustomAlert
        visible={alertVisible.visible}
        message="You already have dishes from another chef in your cart. Adding this dish will remove the previous items. Do you want to continue?"
        onCancel={() => setAlertVisible({visible: false, type: '', dishId: 0})}
        onConfirm={() => {
          methodAddItemInCart(
            alertVisible?.dishId,
            alertVisible?.type,
            'Agree',
          );
          setAlertVisible({visible: false, type: '', dishId: 0});
        }}
      />
    </View>
  );
};

export default SearchCustomerDish;
