import React, {useEffect} from 'react';
import messaging from '@react-native-firebase/messaging';
import PushNotification, {Importance} from 'react-native-push-notification';
import {Platform} from 'react-native';
const PushNotificationConfig = props => {
  PushNotification.configure({
    onNotification: notification => {
      // console.log('global.notificationData ------', JSON.stringify(notification?.data));
      if (notification && Platform.OS != 'ios') {
        props?.onPress(notification);
      }
    },
  });

  useEffect(() => {
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      // console.log('remoteMessage------>Notification controller', remoteMessage.data);
      PushNotification.createChannel(
        {
          channelId: 'channel-id', // (required)
          channelName: 'My channel', // (required)
          channelDescription: 'A channel to categorize your notifications', // (optional) default: undefined.
          playSound: false, // (optional) default: true
          soundName: 'default', // (optional) See `soundName` parameter of `localNotification` function
          importance: Importance.HIGH, // (optional) default: Importance.HIGH. Int value of the Android notification importance
          vibrate: true, // (optional) default: true. Creates the default vibration patten if true.
        },
        created => console.log(`createChannel returned '${created}'`), // (optional) callback returns whether the channel was created, false means it already existed.
      );

      PushNotification.localNotification({
        channelId: 'channel-id',
        message: remoteMessage?.notification?.body,
        title: remoteMessage?.notification?.title,
        userInfo: remoteMessage?.data,
      });
    });
    return unsubscribe;
  }, []);

  return null;
};

export default PushNotificationConfig;
