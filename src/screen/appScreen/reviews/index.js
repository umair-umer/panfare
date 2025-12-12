import {
  View,
  Text,
  FlatList,
  Image,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import AppHeader from '../../../navigation/appHeader';
import imagePath from '../../../theme/imagePath';
import styles from './styles';
import AppButton from '../../../component/commonButton';
import {useDispatch} from 'react-redux';
import {getReviewListApi} from '../../../appRedux/actions/dishSessionAction';
import PagingLoader from '../../../component/PagingLoader';
import Colors from '../../../theme/colors';
import {IMAGE_URL} from '../../../appRedux/apis/commonValue';
import ImageLoadView from '../../../utils/imageLoadView';
import moment from 'moment';

const Reviews = props => {
  const dispatch = useDispatch();
  const {userDetail, whereFrom} = props?.route?.params
    ? props?.route?.params
    : false;
  const [reviewList, setReviewList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [refreshing, setRefreshing] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [lastPageCount, setLastPageCount] = useState(0);
  const [ratingDetail, setRatingDetail] = useState('');
  useEffect(() => {
    AppHeader({
      ...props,
      leftIcon: true,
      leftImage: imagePath.backIcon,
      headerTitle: true,
      Title: 'Reviews & Rating',
      leftClick: () => {
        props.navigation.goBack();
      },
    });
    setIsLoading(true);
    methodReviewList();
  }, []);

  const methodReviewList = (page = 1) => {
    let data = {
      page: page,
      chef_id: userDetail?.id,
    };
    dispatch(getReviewListApi(data)).then(res => {
      //   console.log('res=========>', res);
      if (res) {
        let obj = {
          average_rating: res?.average_rating,
          rating_count: res?.rating_count,
          rating_percentages: res?.rating_percentages,
        };
        setRatingDetail(obj);
        if (res?.data && res?.data?.data?.length) {
          if (page == 1) {
            setReviewList([]);
            setReviewList(res?.data?.data);
            setLastPageCount(res?.data?.last_page);
          } else {
            setReviewList([...reviewList, ...res?.data?.data]);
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
      methodReviewList(currentPage + 1);
      setCurrentPage(currentPage + 1);
    }
  };

  const onRefresh = () => {
    setIsLoading(false);
    setRefreshing(true);
    setCurrentPage(1);
    methodReviewList(1);
  };

  const ratingRenderItem = ({item, index}) => {
    // console.log('item===========>', item);
    return (
      <View style={styles.renderView}>
        <View style={[styles.imageView, {justifyContent: 'space-between'}]}>
          <View style={styles.imageView}>
            {item?.userdetail?.profile_picture ? (
              <ImageLoadView
                source={{uri: IMAGE_URL + item?.userdetail?.profile_picture}}
                resizeMode="cover"
                style={styles.img_tab}
              />
            ) : (
              <Image
                source={imagePath.userLogo}
                resizeMode="contain"
                style={styles.img_tab}
              />
            )}
            <View style={{marginLeft: 8, flex: 1}}>
              <Text numberOfLines={1} style={styles.textTitle}>
                {item?.userdetail?.name}
              </Text>
              <Text style={styles.dateText}>
                {moment(item?.created_at).local().format('MM/DD/YYYY')}
              </Text>
            </View>
          </View>
          <View style={styles.starImgView}>
            <Image
              source={imagePath.starImg}
              resizeMode="contain"
              style={styles.starImg}
            />
            <Text style={styles.ratingText}>
              {Number(item?.rating).toFixed(1)}
            </Text>
          </View>
        </View>
        <Text style={[styles.dateText, {marginTop: 12}]}>{item?.review}</Text>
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

  const calculatePercentage = ratingKey => {
    if (ratingDetail && ratingDetail.rating_percentages) {
      const totalRatings = Object.values(
        ratingDetail.rating_percentages,
      ).reduce((a, b) => a + b, 0);
      if (totalRatings === 0) {
        return 0;
      }
      const percentage =
        ratingDetail.rating_percentages[ratingKey] / totalRatings;
      return percentage ? percentage * 100 : 0;
    }
    return 0;
  };

  return (
    <View style={styles.container}>
      {ratingDetail ? (
        <View style={styles.ratingView}>
          <View style={styles.ratingBox}>
            <Text style={styles.countText}>
              {Number(ratingDetail?.average_rating).toFixed(1)}
            </Text>
            {ratingDetail?.average_rating ? (
              <View style={styles.view_rate}>
                {[...new Array(5)]?.map((i, index) => {
                  return (
                    <View style={{marginHorizontal: 2}} key={index}>
                      <Image
                        source={
                          index + 1 <= Number(ratingDetail?.average_rating)
                            ? imagePath.starImg
                            : imagePath.starUnActive
                        }
                        style={styles.starImg}
                        resizeMode="contain"
                      />
                    </View>
                  );
                })}
              </View>
            ) : (
              <></>
            )}
            <Text style={styles.countReview}>
              ( {ratingDetail?.rating_count}{' '}
              {ratingDetail?.rating_count == 1 ? 'Review' : 'Reviews'} )
            </Text>
          </View>
          <View style={styles.line} />
          <View style={styles.ratingBox}>
            {[5, 4, 3, 2, 1].map(ratingKey => (
              <View style={styles.ratingNumberView} key={ratingKey}>
                <Text style={styles.ratingNumber}>{ratingKey}</Text>
                <View style={styles.ratingLineView}>
                  <View
                    style={[
                      styles.ratingLineOne,
                      {flex: calculatePercentage(ratingKey.toString()) / 100}, // Active part of the line
                    ]}
                  />
                  <View
                    style={[
                      styles.ratingLineTwo,
                      {
                        flex:
                          1 - calculatePercentage(ratingKey.toString()) / 100, // Inactive part of the line
                      },
                    ]}
                  />
                </View>
              </View>
            ))}
          </View>
        </View>
      ) : (
        <></>
      )}
      <FlatList
        data={reviewList}
        renderItem={ratingRenderItem}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          isLoading && (
            <View style={{marginTop: 20}}>
              <ActivityIndicator size={'large'} color={Colors.primary.BLACK} />
            </View>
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
      {/* {whereFrom != 'home' ? (
        <AppButton
          title={'Leave a Review'}
          width={'90%'}
          onPress={() => {
            props.navigation.navigate('ReviewModalScreen', {
              userDetail: userDetail,
              methodCallBack: res => {
                if (res) {
                  setIsLoading(false);
                  setRefreshing(true);
                  setCurrentPage(1);
                  methodReviewList(1);
                }
              },
            });
          }}
          marginBottom={25}
        />
      ) : (
        <></>
      )} */}
    </View>
  );
};

export default Reviews;
