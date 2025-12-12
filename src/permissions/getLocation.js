import {
  isLocationEnabled,
  promptForEnableLocationIfNeeded,
} from 'react-native-android-location-enabler';
import Geolocation from '@react-native-community/geolocation';
import {Platform} from 'react-native';
import {locationPermissions} from './appPermissions';
import {firebaseRemoteConfigData} from '../utils/validation/firebaseRemoteConfig';
import {methodSecurityDecoded, showAlertOneTime} from '../utils/helper';

let google_place_api_key = methodSecurityDecoded(
  firebaseRemoteConfigData.placeKey,
);
// console.log('google_place_api_key===============',google_place_api_key);
export async function geoCurrentLocation(cb) {
  if (Platform.OS == 'android') {
    // const checkEnabled = await isLocationEnabled();
    // console.log('checkEnabled============', checkEnabled);

    try {
      const enableResult = await promptForEnableLocationIfNeeded();
      // console.log('enableResult========>',enableResult);
      if (enableResult) {
        accessLocation(cb);
      } else {
        cb(false);
      }
    } catch (error) {
      // console.log('error================>>>>', error);
      cb(false);
    }
  } else {
    accessLocation(cb);
  }
}

export function accessLocation(cb) {
  locationPermissions(global.showAlertOneTime, status => {
    global.showAlertOneTime = 0;
    if (status) {
      selectLatLong(cb);
      return;
    } else {
      cb(false);
    }
  });
}

export function selectLatLong(cb) {
  Geolocation.getCurrentPosition(
    info => {
      if (info && info.coords && info.coords.latitude) {
        // let addressObj = {
        //   lat: info.coords.latitude,
        //   lng: info.coords.longitude,
        // };
        // cb(addressObj);
        GetAddressFromLatLong(info.coords.latitude, info.coords.longitude, cb);
      } else {
        cb(false);
      }
    },
    error => alert('Sorry, something is wrong \nPlease check your Device GPS'),
    cb(false),
    {
      enableHighAccuracy: false,
      timeout: 200000,
      maximumAge: 1000,
      distanceFilter: 30,
    },
  );
}

export function GetAddressFromLatLong(latitude, longitude, cb) {
  fetch(
    'https://maps.googleapis.com/maps/api/geocode/json?address=' +
      latitude +
      ',' +
      longitude +
      '&key=' +
      google_place_api_key,
  )
    .then(response => response.json())
    .then(responseJson => {
      if (responseJson && responseJson.results.length > 0) {
        let addressComponent = {
          address: responseJson.results[0].formatted_address,
          latitude: latitude,
          longitude: longitude,
        };
        cb(addressComponent);
      } else {
        cb(false);
      }
    })
    .catch(err => {
      cb(false);
    });
}

// export function GetDisatnceBetweenTwoLocation(fromPos, toPos) {
//   return getDistance(fromPos, toPos);
// }
