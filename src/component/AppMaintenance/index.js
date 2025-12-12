import React, {useState, useEffect, useRef} from 'react';
import {
  Platform,
  View,
  Text,
  Linking,
  Dimensions,
  Alert,
  Image,
  StyleSheet,
  AppState,
} from 'react-native';
import CompareVersions from './CompareVersions';
import deviceInfoModule from 'react-native-device-info';
import imagePath from '../../theme/imagePath';
import Colors from '../../theme/colors';
import {APP_SETTINGS} from '../../appRedux/apis/endpoints';
import fonts from '../../theme/fonts';
import {post} from '../../appRedux/apis/apiHelper';

const titleAlert = (title, alertMessage, cb) => {
  Alert.alert(
    title,
    alertMessage,
    [
      {
        text: 'OK',
        onPress: () => {
          if (cb) {
            cb(true);
          }
        },
      },
    ],
    {cancelable: false},
  );
};

const titleConfirm = (title, alertMessage, cb) => {
  Alert.alert(
    title,
    alertMessage,
    [
      {
        text: 'OK',
        onPress: () => {
          if (cb) {
            cb(true);
          }
        },
      },
      {
        text: 'Cancel',
        onPress: () => {
          if (cb) {
            cb(false);
          }
        },
        style: 'cancel',
      },
    ],
    {cancelable: false},
  );
};

const AppMaintenanceDialog = props => {
  const [isShow, setIsShow] = useState(false);
  const appState = useRef(AppState.currentState);
  const [appStateVisible, setAppStateVisible] = useState(appState.current);

  useEffect(() => {
    setTimeout(() => {
      getAppVersionCall();
    }, 2000);
    const subscription = AppState.addEventListener('change', nextAppState => {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        getAppVersionCall();
      }
      appState.current = nextAppState;
      setAppStateVisible(appState.current);
    });

    return () => {
      subscription.remove();
    };
  }, []);

  const getAppVersionCall = async () => {
    try {
      const response = await post({
        url: APP_SETTINGS,
      });
      if (response && response.status) {
        let appVersion = '';
        let appMaintenance = '';
        let maintenanceMassage = 'Pandeux';
        let checkVersion = '';
        let updateForce = '';
        let LinkingUrl = '';
        if (Platform.OS == 'android') {
          appVersion = deviceInfoModule.getVersion();
          appMaintenance = response?.data?.is_maintenance;
          maintenanceMassage = response?.data?.update_message;
          checkVersion = response?.data?.android_version;
          updateForce = response?.data?.android_force_update;
          LinkingUrl = response?.data?.android_app_link;
        } else {
          appVersion = deviceInfoModule.getVersion();
          appMaintenance = response?.data?.is_maintenance;
          maintenanceMassage = response?.data?.update_message;
          checkVersion = response?.data?.ios_version;
          updateForce = response?.data?.ios_force_update;
          LinkingUrl = response?.data?.ios_app_link;
        }
        // console.log("appVersion", LinkingUrl, appVersion);
        if (appMaintenance == 1 || appMaintenance == '1') {
          setIsShow(true);
        }
        checkUpdateValidation(
          appVersion,
          checkVersion,
          updateForce,
          maintenanceMassage,
          LinkingUrl,
        );
      } else {
      }
    } catch (error) {}
  };

  // /* Update Available App Version Validation Function */
  const checkUpdateValidation = async (
    appVersion,
    checkVersion,
    updateForce,
    maintenanceMassage,
    LinkingUrl,
  ) => {
    if (CompareVersions(String(checkVersion), String(appVersion)) == 1) {
      // console.log(
      //   'maintenanceMassage=========',
      //   maintenanceMassage,
      //   appVersion,
      //   checkVersion,
      //   updateForce,
      //   LinkingUrl,
      // );
      if (updateForce == 1 || updateForce == '1') {
        titleAlert('Update available', maintenanceMassage, cb => {
          if (cb) {
            if (LinkingUrl) {
              Linking.openURL(LinkingUrl).catch(err =>
                console.error('An error occurred', err),
              );
            }
          }
        });
      } else {
        titleConfirm('Update available', maintenanceMassage, cb => {
          if (cb) {
            if (LinkingUrl) {
              Linking.openURL(LinkingUrl).catch(err =>
                console.error('An error occurred', err),
              );
            }
          }
        });
      }
    }
  };

  return (
    <>
      {isShow ? (
        <View style={styles.container}>
          <View style={styles.back_ground_img}>
            <Image
              style={{
                width: Dimensions.get('window').width - 20,
                height: Dimensions.get('window').width - 100,
              }}
              resizeMode={'contain'}
              source={imagePath.maintenance}
            />
            <View style={{marginHorizontal: 25}}>
              <Text style={styles.under_going_txt}>
                We're undergoing a bit of Scheduled Maintenance
              </Text>
              <View style={{marginHorizontal: 25, marginTop: 20}}>
                <Text style={styles.sorry_txt}>
                  Sorry for the inconvenience. we'll be back and running as fast
                  as possible.
                </Text>
              </View>
            </View>
          </View>
        </View>
      ) : null}
    </>
  );
};

export default React.memo(AppMaintenanceDialog);
const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'absolute',
    zIndex: 1,
    backgroundColor: Colors.primary.SKY_BLUE,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
  },
  back_ground_img: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  under_going_txt: {
    fontSize: fonts.SIZE_18,
    color: Colors.primary.WHITE,
    textAlign: 'center',
    fontFamily: fonts.Montserrat_Bold,
  },
  sorry_txt: {
    fontSize: fonts.SIZE_14,
    color: Colors.primary.WHITE,
    textAlign: 'center',
    fontFamily: fonts.Montserrat_Medium,
  },
});
