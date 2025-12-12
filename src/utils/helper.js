import React from 'react';
import {Alert, Platform} from 'react-native';
import {handleSetRoot} from '../navigation/navigationService';
import {
  kUserData,
  kUserToken,
  kSorryError,
  KAUthToken,
} from '../appRedux/apis/commonValue';
import {getData, removeItemValue, setData} from '../appRedux/apis/keyChain';
import {showToastMessage} from './Toast';
import DeviceInfo from 'react-native-device-info';
import base64 from 'react-native-base64';
import {firebaseRemoteConfigData} from './validation/firebaseRemoteConfig';
import {setUserDataPayLoad} from '../appRedux/actions/userSessionAction';
import {SHOW_GUEST_USER_POPUP} from '../appRedux/constants/userSessionType';
import {socketCustomLogoutDisconnect, socketIsConnected} from './socket';

// export const getGlobalNavigationRef = () => {
//   return global?.navRef?.getCurrentRoute();
// };
export const socketInstance = {
  socket: null,
  isCustomDisconnect: false,
  isDuringConnection: false,
  launchApp: true,
  last_api_call_time: '',
};
export const loaderRef = ref => {
  globalLoader = ref;
};
export const addReferenceToLoader = ref => {
  globalLoader = ref;
};

export const showLoader = () => {
  globalLoader?.showLoader();
};

export const hideLoader = () => {
  globalLoader?.hideLoader();
};

export const setcommanData = data => {
  commanData = data;
};
export const hasNotchDisplay = val => {
  global.hasNotch = val;
};
export const setDefaultValues = navigation => {
  global.navRef = navigation;
};
export const setUserType = type => {
  global.user_type = type;
};

const setGlobalUserToken = token => {
  global.userToken = token;
};
const setUserData = data => {
  global.userData = data;
};

export const showErrorMessage = () => {
  showToastMessage(kSorryError);
};

export const logout = async () => {
  setGlobalUserToken('');
  setUserData('');
  await removeItemValue(kUserData);
  await removeItemValue(kUserToken);
  await removeItemValue(KAUthToken);
  if (socketIsConnected()) {
    socketCustomLogoutDisconnect();
  }
  handleSetRoot({name: 'Login'});
};

export const getDeviceUniqueId = async () => {
  let device = await DeviceInfo.getUniqueId();
  DEVICE_INFO.device_uniqueid = device;
  return device;
};

export const DEVICE_INFO = {
  device_type: Platform.OS == 'ios' ? 'IOS' : 'ANDROID',
  // device_id: DeviceInfo.getDeviceId(),
  device_uniqueid: 'simulator',
  device_token: 'simulator',
};

export const saveAuthToken = authToken => {
  global.AuthToken = authToken;
};
export const appLog = (type, data) => {
  if (__DEV__) {
    console.log(`${type}------------->`, data ? data : '');
  }
};

// method encode decode -----
export const methodSecurityEncoded = data => {
  let singleEncode = base64.encode(data);
  let encodeSingleWithPass = base64.encode(
    singleEncode + firebaseRemoteConfigData?.pass,
  );
  let sendEncode = base64.encode(
    singleEncode + firebaseRemoteConfigData?.pass + encodeSingleWithPass,
  );
  // console.log("sendEncode-----------", sendEncode);
  return sendEncode;
};

export const methodSecurityDecoded = data => {
  let doubleDecodeString = base64.decode(data);
  let singleDat = doubleDecodeString.split(firebaseRemoteConfigData?.pass);
  if (singleDat && singleDat.length > 0) {
    let singleEndCodeData = singleDat[0];
    let singleDecodeString = base64.decode(singleEndCodeData);
    // console.log("sendDecode-----------", singleDecodeString);
    return singleDecodeString;
  }
};

export const getNotchHeight = () => {
  const hasNotch = DeviceInfo.hasNotch();
  if (hasNotch) {
    const height = 55;
    return height;
  } else {
    return 45;
  }
};
export const methodShowGuestUserPopUp = dispatch => {
  dispatch(setUserDataPayLoad(SHOW_GUEST_USER_POPUP, true));
};
export {setGlobalUserToken, setUserData};
