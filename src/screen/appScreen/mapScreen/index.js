import {
  View,
  Text,
  Image,
  Dimensions,
  TouchableOpacity,
  Linking,
  Platform,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import styles from './styles';
import imagePath from '../../../theme/imagePath';
import MapView, {Marker} from 'react-native-maps';
import {useDispatch} from 'react-redux';
import {getTrackingReqApi} from '../../../appRedux/actions/dishSessionAction';
import Colors from '../../../theme/colors';
import {Wave} from 'react-native-animated-spinkit';
import ShowAddressModal from './showAddressModal';
const {width, height} = Dimensions.get('window');
const ASPECT_RATIO = width / height;
const LATITUDE_DELTA = 0.099;
const LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO;

const MapScreen = props => {
  const dispatch = useDispatch();
  const mapView = useRef(null);
  const {orderId} = props?.route?.params ? props?.route?.params : false;
  const [isLoading, setIsLoading] = useState(true);
  const [modalAddress, setModalAddress] = useState(false);
  const [showAddress, setShowAddress] = useState('');
  const [initialCoords, setInitialCoords] = useState({
    latitude: 37.78825,
    longitude: -122.4324,
    latitudeDelta: LATITUDE_DELTA,
    longitudeDelta: LONGITUDE_DELTA,
  });
  const [customerAdd, setCustomerAdd] = useState({
    latitude: '',
    longitude: '',
  });
  const [chefAdd, setChefAdd] = useState({
    latitude: '',
    longitude: '',
  });
  const [trackDetail, setTrackDetail] = useState({});
  // console.log('trackDetail=======>', trackDetail);
  useEffect(() => {
    methodGetTrackingRecord();
  }, []);

  const methodGetTrackingRecord = () => {
    let request = {
      order_id: orderId,
    };
    dispatch(getTrackingReqApi(request)).then(res => {
      if (res && res?.data) {
        setTrackDetail(res?.data);
        setChefAdd({
          latitude: Number(res?.data?.chefdetail?.chefaddress?.latitude),
          longitude: Number(res?.data?.chefdetail?.chefaddress?.longitude),
        });
        setCustomerAdd({
          latitude: Number(res?.data?.userdetail?.chefaddress?.latitude),
          longitude: Number(res?.data?.userdetail?.chefaddress?.longitude),
        });

        mapView?.current?.animateCamera({
          center: {
            latitude: res?.data?.chefdetail?.chefaddress?.latitude
              ? Number(res?.data?.chefdetail?.chefaddress?.latitude)
              : 37.78825,
            longitude: res?.data?.chefdetail?.chefaddress?.longitude
              ? Number(res?.data?.chefdetail?.chefaddress?.longitude)
              : -122.4324,
          },
          // heading: 0,
          pitch: 70,
          altitude: 3000,
        });
      }
      setIsLoading(false);
    });
  };
  const methodShowOrderStatus = status => {
    let obj = {
      title: '',
      color: '',
    };
    if (status == 'pending') {
      obj.title = 'Pending';
    } else if (status == 'Accept') {
      obj.title = 'Accepted';
    } else if (status == 'Preparing') {
      obj.title = 'Preparing';
    } else if (status == 'Ready') {
      obj.title = 'Ready to picked up';
    } else if (status == 'Delivered') {
      obj.title = 'Delivered';
    } else if (status == 'Reject') {
      obj.title = 'Cancelled';
    }
    return obj;
  };

  const methodMapOpen = async () => {
    const startLat = Number(customerAdd?.latitude);
    const startLng = Number(customerAdd?.longitude);
    const endLat = Number(chefAdd?.latitude);
    const endLng = Number(chefAdd?.longitude);

    let link;

    if (Platform.OS === 'ios') {
      link = `http://maps.apple.com/?saddr=${startLat},${startLng}&daddr=${endLat},${endLng}`;
    } else {
      link = `http://maps.google.com/maps?saddr=${startLat},${startLng}&daddr=${endLat},${endLng}`;
    }

    try {
      const supported = await Linking.canOpenURL(link);

      if (supported) {
        await Linking.openURL(link);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={styles.container}>
      <MapView
        ref={mapView}
        style={{
          flex: 1,
        }}
        showsCompass={true}
        mapPadding={{
          top: 100,
          right: 20,
          bottom: 0,
          left: 10,
        }}
        initialRegion={initialCoords}>
        {chefAdd?.latitude && chefAdd?.longitude ? (
          <Marker
            coordinate={chefAdd}
            image={imagePath.cusine_img}
            // onPress={() => {
            //   setShowAddress('abcd')
            //   setModalAddress(true)
            // }}
          />
        ) : null}
        {customerAdd?.latitude && customerAdd?.longitude ? (
          <Marker
            coordinate={customerAdd}
            image={imagePath.customerHome}
            // onPress={() => {
            //   setShowAddress('abcd')
            //   setModalAddress(true)
            // }}
          />
        ) : null}
      </MapView>
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={() => {
          props.navigation.goBack();
        }}
        style={styles.view_back}>
        <Image
          source={imagePath.backIcon}
          style={styles.img_back}
          resizeMode="contain"
        />
      </TouchableOpacity>
      <View style={styles.orderView}>
        <View style={styles.line} />
        <Text style={styles.orderText}>Your order</Text>
        {isLoading ? (
          <View
            style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
            <Wave
              color={props.color ? props.color : Colors.primary.WHITE}
              size={70}
            />
          </View>
        ) : (
          <View style={styles.imageView}>
            <Image
              source={imagePath.confirmImg}
              resizeMode="contain"
              style={[
                styles.orderImg,
                {
                  tintColor:
                    trackDetail?.order_status == 'pending'
                      ? Colors.primary.GREY
                      : trackDetail?.order_status == 'Reject'
                      ? Colors.secondary.RED_MINT
                      : Colors.secondary.DARK_MINT,
                },
              ]}
            />
            <Image
              source={imagePath.dotGreen}
              resizeMode="contain"
              style={[
                styles.navImg,
                {
                  tintColor:
                    trackDetail?.order_status == 'pending' ||
                    trackDetail?.order_status == 'Accept' ||
                    trackDetail?.order_status == 'Reject'
                      ? Colors.primary.GREY
                      : Colors.secondary.DARK_MINT,
                },
              ]}
            />
            <Image
              source={imagePath.waiterSolid}
              resizeMode="contain"
              style={[
                styles.orderImg,
                {
                  tintColor:
                    trackDetail?.order_status == 'pending' ||
                    trackDetail?.order_status == 'Accept' ||
                    trackDetail?.order_status == 'Reject'
                      ? Colors.primary.GREY
                      : Colors.secondary.DARK_MINT,
                },
              ]}
            />
            <Image
              source={imagePath.dotLight}
              resizeMode="contain"
              style={[
                styles.navImg,
                {
                  tintColor:
                    trackDetail?.order_status == 'Ready' ||
                    trackDetail?.order_status == 'Delivered'
                      ? Colors.secondary.DARK_MINT
                      : Colors.primary.GREY,
                },
              ]}
            />
            <Image
              source={imagePath.waiterImg}
              resizeMode="contain"
              style={[
                styles.orderImg,
                {
                  tintColor:
                    trackDetail?.order_status == 'Delivered'
                      ? Colors.secondary.DARK_MINT
                      : Colors.primary.GREY,
                },
              ]}
            />
          </View>
        )}
        {trackDetail?.order_status ? (
          <Text style={styles.acceptedText}>
            Order {methodShowOrderStatus(trackDetail?.order_status)?.title}
          </Text>
        ) : (
          <></>
        )}
      </View>
      <View style={styles.completedView}>
        {trackDetail &&
        trackDetail?.dishdetail?.length &&
        trackDetail?.dishdetail[0]?.estimated_time ? (
          <View style={{flex: 1}}>
            <Text style={styles.completedText}>Estimated Completed Time</Text>
            <Text style={styles.timeText}>
              {trackDetail?.dishdetail[0]?.estimated_time} min.
            </Text>
          </View>
        ) : (
          <></>
        )}
        {/* <View style={{flex: 1}} /> */}
        <TouchableOpacity
          onPress={() => {
            if (trackDetail?.order_status) {
              methodMapOpen();
            }
          }}
          activeOpacity={0.6}>
          <Image
            source={imagePath.navImg}
            resizeMode="contain"
            style={styles.navImg}
          />
        </TouchableOpacity>
      </View>
      <ShowAddressModal
        visible={modalAddress}
        data={showAddress}
        onCancel={() => {
          setModalAddress(false);
        }}
      />
    </View>
  );
};

export default MapScreen;
