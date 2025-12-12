import React, {useEffect} from 'react';
import {LogBox, Platform, StatusBar, Text, TextInput} from 'react-native';
import FlashMessage from 'react-native-flash-message';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import Routes from './navigation/navigationStack';
import LoaderView from './utils/loaderView';
import {Provider} from 'react-redux';
import configureStore from './appRedux/store';
import {
  DEVICE_INFO,
  getDeviceUniqueId,
  methodSecurityDecoded,
  methodSecurityEncoded,
} from './utils/helper';
import {
  requestAndroidNotificationPermission,
  updateDeviceToken,
} from './utils/notificationController';

import {firebaseRemoteFetchData} from './utils/validation/firebaseRemoteConfig';
import GuestUserPop from './component/guestUserPop';
import AppMaintenance from './component/AppMaintenance';

LogBox.ignoreLogs(['new NativeEventEmitter']);
LogBox.ignoreAllLogs();
const store = configureStore();
const App = props => {
  useEffect(() => {
    // console.log('google--place----key------>',methodSecurityDecoded('UVVsNllWTjVRekpVWkdWNlgybzJkbkJpWm5WT2R5MUlTWGMzY0hjekxTMW5WM0ZyZWxKVlBhbmZhcmVSYW5kb21AMTIzVVZWc05sbFdUalZSZWtwVldrZFdObGd5YnpKa2JrSnBXbTVXVDJSNU1VbFRXR016WTBoamVreFRNVzVXTTBaeVpXeEtWbEJoYm1aaGNtVlNZVzVrYjIxQU1USXo='));
    if (Text.defaultProps == null) {
      Text.defaultProps = {};
    }
    Text.defaultProps.allowFontScaling = false;
    if (TextInput.defaultProps == null) {
      TextInput.defaultProps = {};
    }
    TextInput.defaultProps.allowFontScaling = false;
    LogBox.ignoreLogs(['ViewPropTypes']); //ViewPropTypes Error

    // updateFirebaseConfig();

    generateToken();
    getDeviceUniqueId();
  }, []);

  // ---update firebaseconfig
  const updateFirebaseConfig = async () => {
    await firebaseRemoteFetchData();
  };

  // get device token -----
  const generateToken = async () => {
    if (Platform.OS == 'android') {
      let status = await requestAndroidNotificationPermission();
    }
    try {
      let token = await updateDeviceToken();
      if (token) {
        DEVICE_INFO.device_token = token;
      }
    } catch (error) {
      DEVICE_INFO.device_token = 'simulator';
    }
  };

  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <Provider store={store}>
        <Routes />
        <AppMaintenance />
        <StatusBar
          translucent
          backgroundColor={'transparent'}
          barStyle={'dark-content'}
        />
        <FlashMessage
          duration={4000}
          position="top"
          icon={'auto'}
          floating={true}
          animated={true}
          style={{
            marginTop:
              Platform.OS === 'android' ? StatusBar.currentHeight + 10 : 0,
          }}
        />
        <LoaderView />
        <GuestUserPop />
      </Provider>
    </GestureHandlerRootView>
  );
};
export default App;
