import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import AppHeader from '../../../navigation/appHeader';
import imagePath from '../../../theme/imagePath';
import {useDispatch, useSelector} from 'react-redux';
import styles from './styles';
import AppButton from '../../../component/commonButton';
import GoogleSearch from '../../../utils/googleSearch';
import {
  addUserAddressApi,
  deleteAddressApi,
  editUserAddressApi,
  getUserAddressListApi,
  makeDefaultAddressApi,
} from '../../../appRedux/actions/userSessionAction';
import {showToastMessage} from '../../../utils/Toast';
import TooltipPop from './TooltipPop';

const AddAddress = props => {
  const dispatch = useDispatch();
  const {whereFrom} = props?.route?.params ? props?.route?.params : false;
  const loaderShow = useSelector(state => state.loading.show);
  const [showGooglePlace, setShowGooglePlace] = useState(false);
  const [addressList, setAddressList] = useState([]);
  const [tooltipModal, setTooltipModal] = useState({show: false, detail: ''});
  const [addressEdit, setAddressEdit] = useState(false);

  useEffect(() => {
    AppHeader({
      ...props,
      leftIcon: whereFrom == 'home' ? true : false,
      leftImage: imagePath.backIcon,
      leftClick: () => {
        props.navigation.goBack();
      },
      headerTitle: true,
      Title: 'My Addresses',
    });
    dispatch(getUserAddressListApi()).then(res => {
      if (res) {
        setAddressList(res?.data);
      }
    });
  }, []);

  const addUserAddress = req => {
    let data = {
      address: req?.address ? req?.address : '',
      city: req?.city ? req?.city : '',
      state: req?.state ? req?.state : '',
      zipcode: req?.zipCode ? req?.zipCode : '',
      latitude: req?.latitude ? req?.latitude : '',
      longitude: req?.longitude ? req?.longitude : '',
    };
    dispatch(addUserAddressApi(data)).then(res => {
      if (res) {
        setAddressList(res?.addresslist);
      }
    });
  };

  const editUserAddress = req => {
    // console.log('tooltipModal?.detail-', tooltipModal?.detail);
    let data = {
      address_id: tooltipModal?.detail?.id,
      address: req?.address ? req?.address : '',
      city: req?.city ? req?.city : '',
      state: req?.state ? req?.state : '',
      zipcode: req?.zipCode ? req?.zipCode : '',
      latitude: req?.latitude ? req?.latitude : '',
      longitude: req?.longitude ? req?.longitude : '',
    };
    // console.log('data-----', data);
    dispatch(editUserAddressApi(data)).then(res => {
      setAddressEdit(false);
      setTooltipModal({show: false, detail: ''});
      if (res) {
        setAddressList(res?.addresslist);
      }
    });
  };
  const makeDefaultAddress = req => {
    let data = {
      address_id: req,
    };
    dispatch(makeDefaultAddressApi(data)).then(res => {
      if (res) {
        let tempArr = [...addressList];
        tempArr.forEach(item => {
          item.is_default = 0;
        });
        let indexA = tempArr?.findIndex(i => i?.id == req);
        if (indexA != -1) {
          tempArr[indexA].is_default = 1;
        }
        setAddressList(tempArr);
      }
    });
  };
  const deleteAddress = req => {
    let data = {
      address_id: req,
    };

    dispatch(deleteAddressApi(data)).then(res => {
      if (res) {
        let tempArr = [...addressList];
        let indexA = tempArr?.findIndex(i => i?.id == req);
        if (indexA != -1) {
          tempArr?.splice(indexA, 1);
        }
        setAddressList(tempArr);
      }
      setTooltipModal({show: false, detail: ''});
    });
  };
  return (
    <View style={styles.container}>
      {!loaderShow ? (
        <>
          <View
            style={{
              marginTop: 20,
              minHeight: '55%',
              flex: 1,
            }}>
            <ScrollView bounces={false} style={{flex: 1}}>
              {addressList?.length ? (
                addressList?.map((item, i) => {
                  return (
                    <View key={i} style={styles.view_row}>
                      <TouchableOpacity
                        activeOpacity={0.6}
                        onPress={() => {
                          makeDefaultAddress(item?.id);
                        }}
                        style={[
                          item?.is_default == 1
                            ? styles.addressView
                            : styles.addressView1,
                        ]}>
                        <Text style={styles.text_address}>
                          {item?.address ? item?.address : ''}
                        </Text>
                        {item?.is_default == 1 ? (
                          <Image
                            source={imagePath.select}
                            resizeMode="container"
                            style={styles.selectImg}
                          />
                        ) : (
                          <></>
                        )}
                      </TouchableOpacity>
                      <TouchableOpacity
                        activeOpacity={0.6}
                        onPress={() => {
                          setTooltipModal({show: true, detail: item});
                        }}
                        style={{marginLeft: 5}}>
                        <Image
                          source={imagePath.more_icon}
                          resizeMode="contain"
                          style={{
                            ...styles.img_delete,
                            transform: [{rotate: '90deg'}],
                          }}
                        />
                      </TouchableOpacity>
                    </View>
                  );
                })
              ) : (
                <View style={styles.view_empty}>
                  <Text style={styles.text_empty}>{'No address found'}</Text>
                </View>
                // <TouchableOpacity
                //   onPress={() => {
                //     setShowGooglePlace(true);
                //   }}
                //   activeOpacity={0.6}
                //   style={[styles.addressView1, {marginHorizontal: 20}]}>
                //   <Text style={styles.text_address}>Enter address</Text>
                // </TouchableOpacity>
              )}
            </ScrollView>
          </View>
          <View
            style={{
              position: 'absolute',
              width: '100%',
              bottom: 30,
              zIndex: 1,
            }}>
            {addressList?.length < 5 ? (
              <Text
                onPress={() => {
                  setTooltipModal({show: false, detail: ''});
                  setShowGooglePlace(true);
                }}
                style={styles.text_add}>
                +ADD ADDRESS
              </Text>
            ) : (
              <></>
            )}
            <AppButton
              title="Continue"
              onPress={() => {
                if (!addressList?.length) {
                  showToastMessage('Please add at least one address');
                  return;
                }
                if (whereFrom == 'home') {
                  props.navigation.goBack();
                } else {
                  props.navigation.reset({
                    index: 0,
                    routes: [{name: 'WantChef'}],
                  });
                }
              }}
            />
          </View>
          <GoogleSearch
            showGoogleSearch={showGooglePlace}
            onBack={() => {
              setShowGooglePlace(false);
              setAddressEdit(false);
            }}
            onSubmit={res => {
              setShowGooglePlace(false);
              if (addressEdit) {
                editUserAddress(res);
              } else {
                addUserAddress(res);
              }
            }}
          />
        </>
      ) : (
        <></>
      )}

      <TooltipPop
        modalVisible={tooltipModal?.show}
        onCancel={() => {
          setTooltipModal({show: false, detail: ''});
        }}
        onDelete={() => {
          setTooltipModal({...tooltipModal, show: false});
          if (tooltipModal?.detail?.is_default == 1) {
            return;
          }
          Alert.alert('', 'Are you sure you want to\ndelete this address?', [
            {
              text: 'Cancel',
              onPress: () => {},
            },
            {
              text: 'OK',
              onPress: () => {
                deleteAddress(tooltipModal?.detail?.id);
              },
            },
          ]);
        }}
        onEdit={() => {
          setAddressEdit(true);
          setTooltipModal({...tooltipModal, show: false});
          setShowGooglePlace(true);
          // setTooltipModal({show: false, detail: ''});
        }}
        data={tooltipModal?.detail?.is_default}
      />
    </View>
  );
};

export default AddAddress;
