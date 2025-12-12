import React, {useEffect, useState} from 'react';
import AppHeader from '../../../navigation/appHeader';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {IMAGE_URL, kUserData} from '../../../appRedux/apis/commonValue';
import styles from './styles';
import ImageLoadView from '../../../utils/imageLoadView';
import imagePath from '../../../theme/imagePath';
import {DEVICE_INFO, setUserData} from '../../../utils/helper';
import {
  logOutApi,
  setUserDataPayLoad,
  stripeAccountSetupAction,
  updateChefStatusApi,
  updateNotificationSettingApi,
} from '../../../appRedux/actions/userSessionAction';
import LogoutModal from './logoutModal';
import {Flow} from 'react-native-animated-spinkit';
import Colors from '../../../theme/colors';
import {showToastMessage} from '../../../utils/Toast';
import StripeConnect from '../../../utils/StripeConnect';
import {setData} from '../../../appRedux/apis/keyChain';
import {
  SHOW_GUEST_USER_POPUP,
  USER_DATA_KEY,
} from '../../../appRedux/constants/userSessionType';
import ChefPopUp from '../../../component/ChefPopUp';
import {sendToDishReducer} from '../../../appRedux/actions/dishSessionAction';
import {HOME_PAGE_FILTER_DATA} from '../../../appRedux/constants/dishSessionType';
import {handleSetRoot} from '../../../navigation/navigationService';

const Profile = props => {
  let showMsgOnlyOneTime = false;
  const dispatch = useDispatch();
  const userData = useSelector(state => state.session.userData);
  const [stripeModalShow, setStripeModalShow] = useState(false);
  const [stripeConnectURL, setStripeConnectURL] = useState('');
  const [chefPopUpModal, setChefPopUpModal] = useState(false);
  const [logoutModal, setLogoutModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toggleOn, setToggleOn] = useState(0);
  const [chefStatus, setChefStatus] = useState(0);

  useEffect(() => {
    AppHeader({
      ...props,
      leftTitle: 'Profile',
    });
    if (userData) {
      setToggleOn(Number(userData?.notification_status));
      setChefStatus(Number(userData?.is_chef_available));
    }
  }, [userData]);

  const methodLogOut = () => {
    setLoading('logout');
    let data = {
      ...DEVICE_INFO,
    };
    dispatch(logOutApi(data)).then(res => {
      setLoading(false);
    });
  };
  const notificationSettingApi = () => {
    let data = {
      status_key: toggleOn ? 0 : 1,
    };
    setLoading('notification');
    dispatch(updateNotificationSettingApi(data)).then(res => {
      setLoading(false);
    });
  };
  const chefStatusSettingApi = () => {
    let data = {
      status: chefStatus ? 0 : 1,
    };
    setLoading('chef');
    dispatch(updateChefStatusApi(data)).then(res => {
      setLoading(false);
    });
  };

  // connect strip setUp api -------------
  const methodCallSetupApi = () => {
    dispatch(stripeAccountSetupAction()).then(res => {
      if (res) {
        setStripeConnectURL(res?.data?.stripe_connect_url);
        setStripeModalShow(true);
      }
    });
  };

  const customTab = (title, img, navigation, param) => {
    return (
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={() =>
          navigation ? props.navigation.navigate(navigation, param) : {}
        }
        style={styles.view_tab}>
        <Image source={img} resizeMode="contain" style={styles.img_tab} />
        <Text style={styles.text_title}>{title}</Text>
        <Image
          source={imagePath.leftArrow}
          resizeMode="contain"
          style={styles.img_arrow}
        />
      </TouchableOpacity>
    );
  };
  const methodCheckUserIsChef = () => {
    if (userData?.is_chef == 1 && userData?.is_chef_available) {
      return true;
    }
    // if (userData?.is_chef == 0) {
    //   showToastMessage('Your chef request has already been sent to the admin');
    //   return;
    // }
    // if (!userData?.is_chef) {
    //   // show popup
    //   setChefPopUpModal(true);
    //   return false;
    // }
    // if (!userData?.is_chef_available) {
    //   showToastMessage('Please activate your chef service.');
    //   return false;
    // }
  };
  return (
    <View pointerEvents={loading ? 'none' : 'auto'} style={styles.container}>
      <View style={[styles.view_detail, {marginBottom: 20, marginTop: 2}]}>
        {userData?.id && !global.guestUser ? (
          <>
            <ImageLoadView
              source={{uri: IMAGE_URL + userData?.profile_picture}}
              resizeMode={'cover'}
              style={styles.img_profile}
            />
            <View style={{flex: 1, marginHorizontal: 10}}>
              <Text numberOfLines={2} style={styles.text_name}>
                {userData?.name}
              </Text>
              <Text style={styles.text_number}>
                {userData?.country_code + ' ' + userData?.phone_number}
              </Text>
              {userData?.is_chef_rating && userData?.is_chef == 1 ? (
                <View style={styles.view_rate}>
                  <Image
                    source={imagePath.starImg}
                    resizeMode="contain"
                    style={styles.img_start}
                  />
                  <Text style={styles.text_rating}>
                    {Number(userData?.is_chef_rating).toFixed(1)}
                  </Text>
                </View>
              ) : (
                <></>
              )}
            </View>
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() => {
                props.navigation.navigate('EditProfile');
              }}
              style={styles.view_edit}>
              <Image
                source={imagePath.editprofileblue}
                style={styles.img_edit}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </>
        ) : (
          <View style={styles.view_guest}>
            <Image
              source={imagePath.guest_user}
              resizeMode={'contain'}
              style={[styles.img_profile, {borderRadius: 1}]}
            />
            <Text
              numberOfLines={2}
              style={[styles.text_name, {marginHorizontal: 10, flex: 1}]}>
              Guest User
            </Text>
            <TouchableOpacity
              onPress={() => {
                dispatch(sendToDishReducer(HOME_PAGE_FILTER_DATA, null));
                global.guestUser = null;
                handleSetRoot({name: 'Login'});
                dispatch(setUserDataPayLoad(SHOW_GUEST_USER_POPUP, false));
              }}
              activeOpacity={0.6}
              style={styles.view_cancel}>
              <Text style={styles.text_btn}>Register</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        {userData?.id && !global.guestUser ? (
          <View>
            <Text style={styles.text_account}>Account</Text>
            {userData?.is_chef == 1 ? (
              <TouchableOpacity
                activeOpacity={0.6}
                onPress={() => {
                  chefStatusSettingApi();
                }}
                style={styles.view_tab}>
                <Image
                  source={imagePath.chef}
                  resizeMode="contain"
                  style={styles.img_tab}
                />
                <Text style={styles.text_title}>Chef Service</Text>
                {loading == 'chef' ? (
                  <View style={{marginHorizontal: 10}}>
                    <ActivityIndicator
                      size={'small'}
                      color={Colors.primary.BLACK}
                    />
                  </View>
                ) : (
                  <Image
                    source={
                      chefStatus == 1 ? imagePath.togle_on : imagePath.togle_off
                    }
                    resizeMode="contain"
                    style={styles.toggle_img}
                  />
                )}
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                activeOpacity={0.6}
                onPress={() => {
                  if (userData?.is_chef == 0) {
                    showToastMessage(
                      'Your chef request has already been sent to the admin',
                    );
                    return;
                  }
                  props.navigation.navigate('WantChef', {
                    whereFrom: 'home',
                  });
                }}
                style={styles.view_tab}>
                <Image
                  source={imagePath.chef}
                  resizeMode="contain"
                  style={styles.img_tab}
                />
                <Text style={styles.text_title}>Become a Chef</Text>
                <Image
                  source={imagePath.leftArrow}
                  resizeMode="contain"
                  style={styles.img_arrow}
                />
              </TouchableOpacity>
            )}
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() => {
                props.navigation.navigate('MyWallet');
              }}
              style={{
                ...styles.view_tab,
                display: methodCheckUserIsChef() ? 'flex' : 'none',
              }}>
              <Image
                source={imagePath.wallet}
                resizeMode="contain"
                style={styles.img_tab}
              />
              <Text style={styles.text_title}>My Wallet</Text>
              <Image
                source={imagePath.leftArrow}
                resizeMode="contain"
                style={styles.img_arrow}
              />
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() => {
                if (userData?.refund_policy > 0) {
                  props.navigation.navigate('Schedule');
                } else {
                  showToastMessage(
                    'Please set your Cancellation Policy before configuring your availability.',
                  );
                }
              }}
              style={{
                ...styles.view_tab,
                display: methodCheckUserIsChef() ? 'flex' : 'none',
              }}>
              <Image
                source={imagePath.schedule}
                resizeMode="contain"
                style={styles.img_tab}
              />
              <Text style={styles.text_title}>My Schedule</Text>
              <Image
                source={imagePath.leftArrow}
                resizeMode="contain"
                style={styles.img_arrow}
              />
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() => {
                props.navigation.navigate('Reviews', {
                  userDetail: userData,
                  whereFrom: 'home',
                });
              }}
              style={{
                ...styles.view_tab,
                display: methodCheckUserIsChef() ? 'flex' : 'none',
              }}>
              <Image
                source={imagePath.schedule}
                resizeMode="contain"
                style={styles.img_tab}
              />
              <Text style={styles.text_title}>My reviews</Text>
              <Image
                source={imagePath.leftArrow}
                resizeMode="contain"
                style={styles.img_arrow}
              />
            </TouchableOpacity>
            {/* {customTab('Orders Placed', imagePath.orderBlack)} */}
            {customTab('My Addresses', imagePath.addressBlack, 'AddAddress', {
              whereFrom: 'home',
            })}

            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() => {
                props.navigation.navigate('CancellationPolicy');
              }}
              style={{
                ...styles.view_tab,
                display: methodCheckUserIsChef() ? 'flex' : 'none',
              }}>
              <Image
                source={imagePath.orderCancel}
                resizeMode="contain"
                style={styles.img_tab}
              />
              <Text style={styles.text_title}>Order Cancelation Policy</Text>
              <Image
                source={imagePath.leftArrow}
                resizeMode="contain"
                style={styles.img_arrow}
              />
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() => {
                if (userData?.stripe_setup == 0) {
                  showMsgOnlyOneTime = false;
                  methodCallSetupApi();
                } else {
                  showToastMessage('Your account is already setup.', 'success');
                }
              }}
              style={{
                ...styles.view_tab,
                display: methodCheckUserIsChef() ? 'flex' : 'none',
              }}>
              <Image
                source={imagePath.payment}
                resizeMode="contain"
                style={styles.img_tab}
              />
              <Text style={styles.text_title}>Payment Methods</Text>
              <Image
                source={imagePath.leftArrow}
                resizeMode="contain"
                style={styles.img_arrow}
              />
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() => {
                notificationSettingApi();
              }}
              style={styles.view_tab}>
              <Image
                source={imagePath.notificationBlack}
                resizeMode="contain"
                style={styles.img_tab}
              />
              <Text style={styles.text_title}>Notification Settings</Text>
              {loading == 'notification' ? (
                <View style={{marginHorizontal: 10}}>
                  <ActivityIndicator
                    size={'small'}
                    color={Colors.primary.BLACK}
                  />
                </View>
              ) : (
                <Image
                  source={
                    toggleOn == 1 ? imagePath.togle_on : imagePath.togle_off
                  }
                  resizeMode="contain"
                  style={styles.toggle_img}
                />
              )}
            </TouchableOpacity>
            <Text
              style={[styles.text_account, {marginTop: 15, marginBottom: 10}]}>
              Others
            </Text>

            {customTab('Change Password', imagePath.password, 'ChangePassword')}
          </View>
        ) : (
          <></>
        )}
        {customTab('About Us', imagePath.about, 'AboutUs', {title: 'About Us'})}
        {customTab('Privacy Policy', imagePath.privacy, 'AboutUs', {
          title: 'Privacy Policy',
        })}
        {customTab('Terms & Conditions', imagePath.terms, 'AboutUs', {
          title: 'Terms & Conditions',
        })}
        {userData?.id && !global.guestUser ? (
          <>
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() => {
                setLogoutModal(true);
              }}
              style={styles.view_tab}>
              <Image
                source={imagePath.logout}
                resizeMode="contain"
                style={styles.img_tab}
              />
              {loading == 'logout' ? (
                <View style={{flex: 1}}>
                  <Flow
                    color={Colors.primary.BLACK}
                    size={60}
                    style={{marginLeft: 20}}
                  />
                </View>
              ) : (
                <Text style={styles.text_title}>Logout</Text>
              )}
              <Image
                source={imagePath.leftArrow}
                resizeMode="contain"
                style={styles.img_arrow}
              />
            </TouchableOpacity>
            <View style={{marginBottom: 10}}>
              {customTab('Delete Account', imagePath.delete, 'DeleteAccount')}
            </View>
          </>
        ) : (
          <></>
        )}
        <LogoutModal
          visible={logoutModal}
          onCancel={() => {
            setLogoutModal(false);
          }}
          onConfirm={() => {
            setLogoutModal(false);
            methodLogOut();
          }}
        />
        <ChefPopUp
          visible={chefPopUpModal}
          onCancel={() => {
            setChefPopUpModal(false);
          }}
          onConfirm={() => {
            setChefPopUpModal(false);
            props.navigation.navigate('WantChef', {
              whereFrom: 'home',
            });
          }}
        />
        {stripeModalShow ? (
          <StripeConnect
            stripe_url={stripeConnectURL}
            visible={stripeModalShow}
            onCompletion={response => {
              if (response) {
                let userData = {...global?.userData};
                userData.stripe_setup = 1;
                setData(kUserData, userData);
                setUserData(userData);
                dispatch(setUserDataPayLoad(USER_DATA_KEY, userData));
                if (!showMsgOnlyOneTime) {
                  showToastMessage(
                    'Your account create is successfully. you can add meal',
                    'success',
                  );
                }
              } else {
                if (!showMsgOnlyOneTime) {
                  showToastMessage(
                    'There seems to be a problem while creating your account. Please try again!',
                  );
                }
              }
              showMsgOnlyOneTime = true;
              setStripeModalShow(false);
              setStripeConnectURL('');
            }}
          />
        ) : (
          <></>
        )}
      </ScrollView>
    </View>
  );
};
export default Profile;
