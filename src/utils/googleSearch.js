import React, {useEffect, useRef} from 'react';
import {
  Image,
  View,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Modal,
  Text,
  SafeAreaView,
  Platform,
} from 'react-native';
import Colors from '../theme/colors';
import imagePath from '../theme/imagePath';
import {GooglePlacesAutocomplete} from 'react-native-google-places-autocomplete';
import {methodSecurityDecoded} from './helper';
import {firebaseRemoteConfigData} from './validation/firebaseRemoteConfig';
import fonts from '../theme/fonts';

const GoogleSearch = props => {
  // console.log('props-------',props?.myData);
  let google_place_api_key = methodSecurityDecoded(
    firebaseRemoteConfigData.placeKey,
  );

  const placesRef = useRef();
  useEffect(() => {
    if (props?.myData) {
      // placesRef?.current?.setAddressText(props?.myData);
    }
  }, []);

  const getLocationDetailsFromLatLng = async (lat, lng) => {
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${google_place_api_key}`,
    );
    const data = await response.json();
    const addressComponents = data.results[0]?.address_components || [];
    let zipCode = '';
    let city = '';
    let state = '';

    for (let component of addressComponents) {
      if (component.types.includes('postal_code')) {
        zipCode = component.long_name;
      } else if (component.types.includes('locality')) {
        city = component.long_name;
      } else if (component.types.includes('administrative_area_level_1')) {
        state = component.long_name;
      }
    }
    return {zipCode, city, state};
  };

  return (
    <SafeAreaView style={{flex: 1}}>
      <Modal
        transparent={true}
        visible={props?.showGoogleSearch}
        onRequestClose={() => {
          props?.onBack();
        }}>
        <View style={styles.container}>
          <View style={styles.sub_container}>
            <View style={styles.serachBar}>
              <TouchableOpacity
                activeOpacity={0.6}
                onPress={() => {
                  props?.onBack();
                }}>
                <Image
                  source={imagePath.backIcon}
                  style={styles.back_logo}
                  resizeMode="contain"
                />
              </TouchableOpacity>
              <Text style={styles.text_search}>Search Address</Text>
            </View>

            <GooglePlacesAutocomplete
              ref={placesRef}
              placeholder="Enter Location"
              autoFocus
              returnKeyType={'search'}
              fetchDetails={true}
              renderDescription={row => row.description}
              onPress={async (data, details = null) => {
                // console.log("data:", data, "details:", JSON.stringify(details));

                if (details) {
                  const lat = details.geometry.location.lat;
                  const lng = details.geometry.location.lng;
                  const {zipCode, city, state} =
                    await getLocationDetailsFromLatLng(lat, lng);
                  let obj = {
                    latitude: lat,
                    longitude: lng,
                    address: data.description,
                    zipCode,
                    city,
                    state,
                  };
                  props?.onSubmit(obj);
                }
              }}
              query={{
                key: google_place_api_key,
                language: 'en',
              }}
              styles={{
                textInputContainer: {
                  height: 50,
                },
                textInput: {
                  height: 50,
                  backgroundColor: Colors.primary.WHITE,
                  borderRadius: 10,
                  borderWidth: 1,
                  borderColor: Colors.primary.GREY,
                },
              }}
              nearbyPlacesAPI="GooglePlacesSearch"
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default GoogleSearch;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#00000022',
  },
  serachBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 5,
    marginTop: Platform.OS == 'ios' ? 35 : 5,
    marginBottom: 20,
  },
  sub_container: {
    height: Dimensions.get('window').height,
    width: Dimensions.get('window').width,
    backgroundColor: Colors.primary.WHITE,
    paddingHorizontal: 10,
    paddingVertical: 20,
  },
  back_logo: {
    height: 30,
    width: 30,
  },
  text_search: {
    fontSize: 20,
    color: Colors.secondary.DARK_BLACK,
    fontFamily: fonts.Montserrat_SemiBold,
    marginHorizontal: 15,
    flex: 1,
  },
});
