import {
  View,
  Text,
  Image,
  FlatList,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './styles';
import AppHeader from '../../../navigation/appHeader';
import imagePath from '../../../theme/imagePath';
import fonts from '../../../theme/fonts';
import {useDispatch} from 'react-redux';
import {getMyWalletDetailApi} from '../../../appRedux/actions/dishSessionAction';
import PagingLoader from '../../../component/PagingLoader';
import Colors from '../../../theme/colors';
import moment from 'moment';
import ImageLoadView from '../../../utils/imageLoadView';
import {IMAGE_URL} from '../../../appRedux/apis/commonValue';

const MyWallet = props => {
  const dispatch = useDispatch();
  const [walletAmount, setWalletAmount] = useState(0);
  const [dishListArr, setDishListArr] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [refreshing, setRefreshing] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [lastPageCount, setLastPageCount] = useState(0);

  useEffect(() => {
    AppHeader({
      ...props,
      leftIcon: true,
      leftImage: imagePath.backIcon,
      leftClick: () => {
        props.navigation.goBack();
      },
      headerTitle: true,
      Title: 'My Wallet',
    });
    setIsLoading(true);
    methodGetWalletData();
  }, []);

  const methodGetWalletData = (page = 1) => {
    let data = {
      page: page,
    };
    dispatch(getMyWalletDetailApi(data)).then(res => {
      // console.log('res-------wallet------', res);
      if (res) {
        setWalletAmount(res?.totalwallet);
        if (res?.data && res?.data?.data?.length) {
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
      }
    });
  };
  const onScroll = () => {
    if (!isPageLoading && !refreshing && currentPage < lastPageCount) {
      setIsPageLoading(true);
      methodGetWalletData(currentPage + 1);
      setCurrentPage(currentPage + 1);
    }
  };

  const onRefresh = () => {
    setIsLoading(false);
    setRefreshing(true);
    setCurrentPage(1);
    methodGetWalletData(1);
  };

  const methodBasePrice = item => {
    let basePrice = Number(item?.dish_amount) - Number(item?.discount);
    return Number(basePrice).toFixed(2);
  };

  const renderItem = ({item}) => {
    // console.log('item-----------', item);
    return (
      <View style={styles.renderView}>
        <View style={styles.profileView}>
          <View>
            {item?.chefdetail?.profile_picture ? (
              <ImageLoadView
                source={{uri: IMAGE_URL + item?.chefdetail?.profile_picture}}
                resizeMode="cover"
                style={styles.profileImg}
              />
            ) : (
              <Image
                source={imagePath.userLogo}
                resizeMode="contain"
                style={styles.profileImg}
              />
            )}
            <View
              style={{
                ...styles.view_rate,
                display: item?.is_chef_rating ? 'flex' : 'none',
              }}>
              <Image
                source={imagePath.starImg}
                resizeMode="contain"
                style={styles.img_star}
              />
              <Text style={styles.text_rate}>
                {Number(item?.is_chef_rating).toFixed(1)}
              </Text>
            </View>
          </View>
          <View style={{flex: 1, marginLeft: 9}}>
            <View style={styles.view_asap}>
              <Text numberOfLines={2} style={[styles.userName, {flex: 1}]}>
                {item?.chefdetail?.name}
              </Text>
              <Text style={styles.text_price}>
                $
                {Number(
                  item?.chef_payable_amount ? item?.chef_payable_amount : 0,
                ).toFixed(2)}
              </Text>
            </View>
            <View
              style={[
                styles.view_time,
                {
                  marginHorizontal: 1,
                  display:
                    item?.delivery_date && item?.order_status == 'Delivered'
                      ? 'flex'
                      : 'none',
                },
              ]}>
              <Image
                source={imagePath.iconTimer}
                style={styles.img_timer}
                resizeMode="contain"
              />
              <Text style={[styles.text_time, {marginHorizontal: 5}]}>
                {moment
                  .utc(item?.delivery_date, 'YYYY-MM-DD HH:mm:ss')
                  .local()
                  .format('MMMM Do')}
              </Text>
              <Text style={styles.text_time}>
                {moment
                  .utc(item?.delivery_date, 'YYYY-MM-DD HH:mm:ss')
                  .local()
                  .format('hh:mma')}
              </Text>
            </View>

            {/* {item?.orderscheduledetail ? (
              <View style={[styles.view_asap, {marginTop: 5}]}>
                <Image
                  source={imagePath.iconTimer}
                  resizeMode="contain"
                  style={styles.img_asap}
                />
                <Text style={styles.timeText}>
                  {moment(item?.orderscheduledetail?.order_date).format(
                    'MMMM Do',
                  )}
                </Text>
                <Text style={[styles.timeText, {marginLeft: 5}]}>
                  {moment(
                    item?.orderscheduledetail?.start_time,
                    'HH:mm:ss',
                  ).format('hh:mm a')}{' '}
                  -{' '}
                </Text>
                <Text style={styles.timeText}>
                  {moment(
                    item?.orderscheduledetail?.end_time,
                    'HH:mm:ss',
                  ).format('hh:mm a')}
                </Text>
              </View>
            ) : item?.is_asap ? (
              <View style={[styles.view_asap, {marginTop: 5}]}>
                <Image
                  source={imagePath.iconTimer}
                  resizeMode="contain"
                  style={styles.img_asap}
                />
                <Text style={styles.timeText}>ASAP</Text>
              </View>
            ) : (
              <></>
            )} */}
          </View>
        </View>
        <View style={[styles.line, {marginVertical: 12}]} />

        {item?.dishdetail?.length ? (
          item?.dishdetail?.map((data, i) => {
            return (
              <View key={i}>
                <View style={styles.profileView}>
                  {data?.dishname?.dishimage?.length ? (
                    <ImageLoadView
                      source={{
                        uri: IMAGE_URL + data?.dishname?.dishimage[0].media,
                      }}
                      resizeMode="cover"
                      style={styles.dishImg}
                    />
                  ) : (
                    <Image
                      source={imagePath.placeholder}
                      resizeMode="contain"
                      style={styles.dishImg}
                    />
                  )}
                  <View style={styles.DishView}>
                    <Text numberOfLines={1} style={styles.dishType}>
                      {data?.dishname?.dish_name}
                    </Text>
                    <Text
                      style={[
                        styles.dishType,
                        {fontFamily: fonts.Montserrat_Medium},
                      ]}>
                      x{data?.quantity}
                    </Text>
                  </View>
                </View>
                {item?.dishdetail?.length - 1 != i ? (
                  <View style={styles.line} />
                ) : (
                  <></>
                )}
              </View>
            );
          })
        ) : (
          <></>
        )}
        <View style={[styles.view_order, {marginTop: 10}]}>
          <Text>Food Ordered</Text>
          <Text>${methodBasePrice(item)}</Text>
        </View>
        <View style={styles.view_order}>
          <Text>Service Fee</Text>
          <Text>
            {`(-$${Number(
              methodBasePrice(item) - Number(item?.chef_payable_amount),
            ).toFixed(2)})`}
          </Text>
        </View>
        <View style={styles.view_order}>
          <Text style={styles.text_cost}>Total Cost</Text>
          <Text style={styles.text_cost}>
            ${Number(item?.chef_payable_amount).toFixed(2)}
          </Text>
        </View>
      </View>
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
  // console.log('walletAmount=====',walletAmount);
  return (
    <View style={styles.container}>
      <View style={styles.image_view}>
        <Image
          source={imagePath.cardBg}
          resizeMode="contain"
          style={styles.cardImg}
        />
        <View style={{position: 'absolute', left: 40, width: '70%'}}>
          <Text numberOfLines={2} style={styles.priceText}>
            ${Number(walletAmount)?.toFixed(1)}
          </Text>
          <Text style={styles.earnedText}>Total Amount Earned</Text>
        </View>
      </View>
      <FlatList
        data={dishListArr}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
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
    </View>
  );
};

export default MyWallet;
