import React, {useEffect, useState, useRef} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  RefreshControl,
  ActivityIndicator,
  Dimensions,
  ScrollView,
} from 'react-native';
import AppHeader from '../../../navigation/appHeader';
import imagePath from '../../../theme/imagePath';
import styles from './styles';
import Swiper from 'react-native-swiper';
import ImageLoadView from '../../../utils/imageLoadView';
import {IMAGE_URL} from '../../../appRedux/apis/commonValue';
import {
  addCartMyDishApi,
  getCartCountApi,
  getCustomerDishListApi,
} from '../../../appRedux/actions/dishSessionAction';
import {useDispatch, useSelector} from 'react-redux';
import PagingLoader from '../../../component/PagingLoader';
import Colors from '../../../theme/colors';
import DescriptionModal from '../../../component/DescriptionModal';
import CuisineFilter from '../../../component/CuisineFilter';
import {methodShowGuestUserPopUp} from '../../../utils/helper';
import {loadingShow} from '../../../appRedux/actions/loadingAction';
import CustomAlert from '../../../component/CustomAlert';

const ProductDetails = props => {
  const dispatch = useDispatch();
  const {cartCount, chef_id, cartChefDetail} = useSelector(
    state => state.dishSession,
  );
  const loaderShow = useSelector(state => state.loading.show);
  const chefData = props?.route?.params?.chefDetail;
  const [chefDetail, setChefDetail] = useState('');
  const [select, setSelect] = useState(-1);
  const [descriptionModal, setDescriptionModal] = useState(false);
  const [cuisineArr, setCuisineArr] = useState([{id: -1, title: 'All'}]);
  const [dishListArr, setDishListArr] = useState([]);
  const [detailCustomerDish, setDetailCustomerDish] = useState({});
  const [isLoading, setIsLoading] = useState(false);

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
    AppHeader({
      ...props,
      leftIcon: true,
      leftImage: imagePath.backIcon,
      leftClick: () => {
        props.navigation.goBack();
      },
      rightIcon_tow: true,
      rightIcon: imagePath.searchGrey,
      rightIconClick: () => {
        props.navigation.navigate('SearchCustomerDish', {
          chefDetail,
          methodCallBack,
        });
      },
      cartIcon: true,
      cartImg: imagePath.cart,
      cartClick: () => {
        if (global.guestUser) {
          methodShowGuestUserPopUp(dispatch);
          return;
        }
        props.navigation.navigate('Checkout', {methodCallBack});
      },
      cartCount: cartCount ? cartCount : 0,
    });
  }, [cartCount, dishListArr]);

  useEffect(() => {
    if (!global.guestUser) {
      dispatch(getCartCountApi());
    }
    dispatch(loadingShow(true));
    methodCustomerDishListApi();
  }, [chef_id]);

  const methodCustomerDishListApi = (page = 1, cuisine = '') => {
    let request = {
      page: page,
      cuisine_id: cuisine == -1 ? '' : cuisine,
      chef_id: chef_id,
    };
    // console.log('request-------',request);
    dispatch(getCustomerDishListApi(request)).then(res => {
      if (res && res?.data) {
        if (res?.chefdata) {
          let chefRes = {
            ...res?.chefdata,
            id: res?.chefdata?.id,
          };
          setChefDetail(chefRes);
          const transformedArray = chefRes?.chefcauisine.map(
            item => item.cuisinetype,
          );
          let tempArr = [...transformedArray];
          tempArr?.unshift({id: -1, title: 'All'});
          setCuisineArr(tempArr);
        }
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
      dispatch(loadingShow(false));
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
    methodCustomerDishListApi(1, id);
  };

  const onScroll = () => {
    if (!isPageLoading && !refreshing && currentPage < lastPageCount) {
      setIsPageLoading(true);
      methodCustomerDishListApi(currentPage + 1, select);
      setCurrentPage(currentPage + 1);
    }
  };

  const onRefresh = () => {
    setIsLoading(false);
    setRefreshing(true);
    setCurrentPage(1);
    methodCustomerDishListApi(1, select);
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
        dispatch(getCartCountApi());
      }
    });
  };

  const methodCallBack = (data, id) => {
    let tempArr = [...dishListArr];

    if (data === 'cartDelete') {
      tempArr = tempArr.map(item => ({
        ...item,
        cartitem: null,
      }));
    } else {
      let dishIdx = tempArr?.findIndex(item => item?.id == id);
      if (dishIdx !== -1) {
        tempArr[dishIdx].cartitem = data;
      }
    }

    setDishListArr(tempArr);
    dispatch(getCartCountApi());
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

  const headerComponent = () => {
    return (
      <>
        {chefDetail ? (
          <>
            <View style={styles.wrapper}>
              <Swiper
                style={styles.wrapper}
                removeClippedSubviews={false} // Disable removing out-of-view components
                autoplayTimeout={2.5}
                showsButtons={false}
                showsPagination={false}
                autoplay
                dot={<View style={styles.view_dot} />}
                activeDot={<View style={styles.view_active_dot} />}>
                {chefDetail?.dishimage?.length ? (
                  chefDetail?.dishimage?.map((data, i) => {
                    return (
                      <View key={i}>
                        <ImageLoadView
                          source={{uri: IMAGE_URL + data?.media}}
                          resizeMode="cover"
                          style={styles.bgImg}
                        />
                      </View>
                    );
                  })
                ) : (
                  <></>
                )}
              </Swiper>
              <View style={styles.profileView}>
                {chefDetail?.profile_picture ? (
                  <ImageLoadView
                    source={{uri: IMAGE_URL + chefDetail?.profile_picture}}
                    resizeMode="cover"
                    style={styles.profileImg}
                  />
                ) : (
                  <Image
                    source={imagePath.placeholder}
                    resizeMode="cover"
                    style={styles.profileImg}
                  />
                )}
              </View>
            </View>

            <Text numberOfLines={2} style={styles.userText}>
              {chefDetail?.name}
            </Text>
            {chefDetail?.avg_rating ? (
              <View style={styles.view_rate}>
                {[...new Array(5)]?.map((i, index) => {
                  return (
                    <View style={{marginHorizontal: 2}} key={index}>
                      <Image
                        source={
                          index + 1 <= Number(chefDetail?.avg_rating)
                            ? imagePath.starImg
                            : imagePath.starUnActive
                        }
                        style={styles.starImg}
                        resizeMode="contain"
                      />
                    </View>
                  );
                })}
                <Text style={styles.rettingNumber}>
                  {Number(chefDetail?.avg_rating).toFixed(1)}
                </Text>
              </View>
            ) : (
              <></>
            )}
            {chefDetail?.review_count ? (
              <TouchableOpacity
                onPress={() => {
                  if (global.guestUser) {
                    methodShowGuestUserPopUp(dispatch);
                    return;
                  }
                  props.navigation.navigate('Reviews', {
                    userDetail: chefDetail,
                  });
                }}
                activeOpacity={0.6}>
                <Text style={styles.reviewText}>{`${chefDetail?.review_count} ${
                  Number(chefDetail?.review_count) > 1 ? 'Reviews' : 'Review'
                }`}</Text>
              </TouchableOpacity>
            ) : (
              <></>
            )}
            {chefDetail?.bio ? (
              <Text style={styles.loremText}>{chefDetail?.bio}</Text>
            ) : (
              <></>
            )}
            <View style={styles.lineView} />
            <CuisineFilter
              cuisineArr={cuisineArr}
              select={select}
              setSelect={methodFilterWithCuisine}
            />
            {isLoading && (
              <ActivityIndicator size={'large'} color={Colors.primary.BLACK} />
            )}
          </>
        ) : (
          <></>
        )}
      </>
    );
  };

  return (
    !loaderShow && (
      <View style={styles.container}>
        <FlatList
          data={dishListArr}
          renderItem={DishRenderItem}
          keyExtractor={(item, index) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={emptyComponent()}
          contentContainerStyle={{flexGrow: 1}}
          onEndReached={onScroll}
          onEndReachedThreshold={0.8}
          // refreshControl={
          //   <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          // }
          ListFooterComponent={
            <View style={{marginBottom: 10}}>
              {isPageLoading && <PagingLoader />}
            </View>
          }
          ListHeaderComponent={headerComponent()}
          // stickyHeaderIndices={[1]}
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
          onCancel={() =>
            setAlertVisible({visible: false, type: '', dishId: 0})
          }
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
    )
  );
};

export default ProductDetails;
