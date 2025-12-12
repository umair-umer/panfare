import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  Alert,
  DeviceEventEmitter,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './styles';
import AppHeader from '../../../navigation/appHeader';
import imagePath from '../../../theme/imagePath';
import {
  deleteNotificationApi,
  notificationListReqApi,
  sendToDishReducer,
} from '../../../appRedux/actions/dishSessionAction';
import {useDispatch} from 'react-redux';
import Colors from '../../../theme/colors';
import PagingLoader from '../../../component/PagingLoader';
import {AppConstant} from '../../../constants/appconstant';
import moment from 'moment';
import {
  getProfileApi,
  sendToUserReducer,
} from '../../../appRedux/actions/userSessionAction';
import {UNREAD_NOTIFICATION_COUNT} from '../../../appRedux/constants/userSessionType';
import {CHEF_ID_TYPE} from '../../../appRedux/constants/dishSessionType';
import CustomAlert from '../../../component/CustomAlert';

const Notification = props => {
  const dispatch = useDispatch();
  const [notificationList, setNotificationList] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [refreshing, setRefreshing] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [lastPageCount, setLastPageCount] = useState(0);
  const [alertVisible, setAlertVisible] = useState(false);
  useEffect(() => {
    AppHeader({
      ...props,
      leftIcon: true,
      leftImage: imagePath.backIcon,
      leftClick: () => {
        props.navigation.goBack();
      },
      headerTitle: true,
      Title: 'Notifications',
      notificationIcon: notificationList?.length ? true : false,
      notificationImg: imagePath.delete,
      heightShareImg: 30,
      notificationClick: () => {
        methodDeleteNotification();
      },
    });
  }, [notificationList]);

  useEffect(() => {
    setIsLoading(true);
    methodGetNotification();
    dispatch(sendToUserReducer(UNREAD_NOTIFICATION_COUNT, 0));
  }, []);

  const methodGetNotification = (page = 1) => {
    let request = {
      page: page,
    };
    dispatch(notificationListReqApi(request)).then(res => {
      if (res && res?.data) {
        if (page == 1) {
          setNotificationList([]);
          setNotificationList(res?.data?.data);
          setLastPageCount(res?.data?.last_page);
        } else {
          setNotificationList([...notificationList, ...res?.data?.data]);
          setLastPageCount(res?.data?.last_page);
        }
      }
      setIsLoading(false);
      setRefreshing(false);
      setIsPageLoading(false);
    });
  };
  const onScroll = () => {
    if (!isPageLoading && !refreshing && currentPage < lastPageCount) {
      setIsPageLoading(true);
      methodGetNotification(currentPage + 1);
      setCurrentPage(currentPage + 1);
    }
  };

  const onRefresh = () => {
    setIsLoading(false);
    setRefreshing(true);
    setCurrentPage(1);
    methodGetNotification(1);
  };
  const methodDeleteNotification = () => {
    setAlertVisible(true);
    // Alert.alert(
    //   AppConstant.appName,
    //   'Are your sure you want to delete notifications',
    //   [
    //     {
    //       text: 'Cancel',
    //       onPress: () => console.log('Cancel Pressed'),
    //       // style: 'cancel',
    //     },
    //     {
    //       text: 'OK',
    //       onPress: () =>
    //         dispatch(deleteNotificationApi()).then(res => {
    //           // console.log('res---delete---notification', res);
    //           if (res) {
    //             setNotificationList([]);
    //           }
    //         }),
    //     },
    //   ],
    // );
  };

  const goToNotification = data => {
    if (
      data?.notification_type == 'Order_place' ||
      data?.notification_type == 'Order_canceled' ||
      data?.notification_type == 'Order_rejected' ||
      data?.notification_type == 'Order_delivered' ||
      data?.notification_type == 'Order_request' ||
      data?.notification_type == 'Discount_request' ||
      data?.notification_type == 'Order_confirmation' ||
      data?.notification_type == 'Order_pickup' ||
      data?.notification_type == 'Order_prepared'
    ) {
      props.navigation.navigate('BottomTab', {screen: 'Orders'});
      setTimeout(() => {
        DeviceEventEmitter.emit(
          'FromNotificationSecondTab',
          data?.notification_type,
        );
      }, 600);
    } else if (data?.notification_type == 'Chef_confirmation') {
      dispatch(getProfileApi());
      setTimeout(() => {
        props.navigation.navigate('BottomTab', {screen: 'Profile'});
      }, 200);
      // props.navigation.navigate('BottomTab', {screen: 'Profile'});
    } else if (data?.notification_type == 'new_chef_notification') {
      dispatch(sendToDishReducer(CHEF_ID_TYPE, data?.notify_from));
      props.navigation.navigate('ProductDetails');
    } else if (data?.notification_type == 'Discount_approved') {
      props.navigation.navigate('Checkout', {whereFrom: 'Notification'});
    }
  };

  const renderItem = ({item}) => {
    return (
      <TouchableOpacity
        onPress={() => {
          goToNotification(item);
        }}
        style={styles.renderView}>
        {/* <Image
          source={imagePath.profileImg}
          resizeMode="contain"
          style={styles.profileImg}
        /> */}
        <View style={{flex: 1}}>
          <Text style={styles.titleText}>{item?.title}</Text>
          <Text style={styles.loremText}>{item?.message}</Text>
        </View>
        <Text style={styles.timeText}>
          {moment.utc(item?.created_at).local().fromNow()}
        </Text>
      </TouchableOpacity>
    );
  };
  const emptyComponent = () => {
    return !isLoading ? (
      <View style={styles.view_empty}>
        <Text style={styles.text_empty}>No Data found</Text>
      </View>
    ) : (
      <View style={styles.view_empty}>
        <ActivityIndicator size={'large'} color={Colors.primary.BLACK} />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={notificationList}
        renderItem={renderItem}
        keyExtractor={(item, index) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        // ListHeaderComponent={
        //   isLoading && (
        //     <View style={{marginTop:20}}>
        //     <ActivityIndicator size={'large'} color={Colors.primary.BLACK} />
        //     </View>
        //   )
        // }
        ListEmptyComponent={emptyComponent()}
        contentContainerStyle={{flexGrow: 1}}
        onEndReached={onScroll}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListFooterComponent={
          <View style={{marginBottom: 10}}>
            {isPageLoading && <PagingLoader />}
          </View>
        }
      />
      <CustomAlert
        visible={alertVisible}
        message="Are your sure you want to delete notifications"
        onCancel={() => setAlertVisible(false)}
        onConfirm={() => {
          setAlertVisible(false);
          dispatch(deleteNotificationApi()).then(res => {
            // console.log('res---delete---notification', res);
            if (res) {
              setNotificationList([]);
            }
          });
        }}
        confirmText="OK"
        cancelText="Cancel"
        showCancel={true}
      />
    </View>
  );
};

export default Notification;
