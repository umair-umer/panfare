import {Platform} from 'react-native';
import messaging from '@react-native-firebase/messaging';
import {check, PERMISSIONS, request} from 'react-native-permissions';

export async function updateDeviceToken() {
  let token = null;
  if (Platform.OS === 'android') {
    token = await getToken();
  } else {
    token = await checkPermission();
  }
  return token;
}

export async function getToken() {
  let fcmToken = null;
  // await messaging().deleteToken();
  if (Platform.OS == 'ios') {
    if (!messaging().isDeviceRegisteredForRemoteMessages) {
      await messaging().registerDeviceForRemoteMessages();
    }
  }
  //   fcmToken = await messaging().getToken();
  try {
    fcmToken = await messaging().getToken();
    return fcmToken;
  } catch (error) {
    console.error('Error getting FCM token:', error);
    return false;
  }
}

export async function checkPermission() {
  return await messaging()
    .hasPermission()
    .then(enabled => {
      if (enabled) {
        return getToken();
      } else {
        return requestPermission();
      }
    });
}

export async function requestPermission() {
  try {
    return messaging()
      .requestPermission()
      .then(enabled => {
        if (enabled) {
          return getToken();
        }
      });
  } catch (error) {}
}
export const requestAndroidNotificationPermission = async () => {
  return new Promise((resolve, reject) => {
    check(
      Platform.select({
        android: PERMISSIONS.ANDROID.POST_NOTIFICATIONS,
      }),
    )
      .then(result => {
        // console.log('requestAndroidNotificationPermission----------------', result);
        if (
          result === 'blocked' ||
          result === 'unavailable' ||
          result === 'denied'
        ) {
          request(
            Platform.select({
              android: PERMISSIONS.ANDROID.POST_NOTIFICATIONS,
            }),
          )
            .then(res => {
              resolve(true);
            })
            .catch(e => {
              resolve(false);
            });
        } else {
          resolve(true);
        }
      })
      .catch(e => {
        // console.log('e-------', e);
        // console.log('[request][check]err');
        resolve(false);
      });
  });
};
