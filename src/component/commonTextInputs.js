import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import Colors from '../theme/colors';
import font from '../theme/fonts';
import imagePath from '../theme/imagePath';
import CountryFlag from 'react-native-country-flag';

const AppInput = props => {
  const [isTextInputFocused, setTextInputFocused] = useState(false);
  const countryData = require('../utils/countries.json');

  return (
    <View
      style={{
        marginVertical: 8,
        marginTop: props.marginTop,
        marginBottom: props.marginBottom,
        marginHorizontal: props.marginHorizontal ? props.marginHorizontal : 27,
      }}>
      {props?.label ? (
        <Text style={styles.text_label}>{props?.label}</Text>
      ) : (
        <></>
      )}
      <View
        style={{
          borderRadius: props.borderRadius ? props.borderRadius : 16,
          alignSelf: 'center',
          // alignItems: 'center',
          height: props.height ? props.height : 65,
          backgroundColor: props.backgroundColor
            ? props.backgroundColor
            : Colors.secondary.ICEBERG,
          flexDirection: 'row',
          paddingHorizontal: 15,
          paddingVertical: props?.paddingVertical ? props?.paddingVertical : 0,
          borderWidth: isTextInputFocused ? 1 : 0,
          borderColor: Colors.secondary.LIGHT_GRAY,
        }}>
        {props?.countryCode ? (
          <TouchableOpacity
            onPress={() => {
              props.pressCountryCode();
            }}
            activeOpacity={0.6}
            style={styles.view_code}>
            <View style={{marginRight: 3}}>
              <CountryFlag
                isoCode={
                  countryData?.length && props?.countryCode
                    ? countryData?.find(
                        item => item?.dial_code == props?.countryCode,
                      )?.code
                    : 'US'
                }
                size={13}
              />
            </View>
            <Text style={styles.text_code}>{props?.countryCode}</Text>
            <Image
              source={imagePath.leftArrow}
              resizeMode="contain"
              style={styles.arrow}
            />
          </TouchableOpacity>
        ) : (
          <></>
        )}
        {props?.sign ? (
          <Text style={styles.text_sign}>{props?.sign}</Text>
        ) : (
          <></>
        )}
        <TextInput
          style={{
            fontFamily: props.fontFamily
              ? props.fontFamily
              : font.Montserrat_Regular,
            flex: 1,
            fontSize: font.SIZE_14,
            color: props.colorText ? props.colorText : Colors.primary.BLACK,
            textAlignVertical: props?.textAlignVertical ? 'top' : 'auto',
          }}
          onFocus={() => setTextInputFocused(true)}
          value={props.value}
          placeholder={props.placeholder}
          placeholderTextColor={
            props.placeholderTextColor
              ? props.placeholderTextColor
              : Colors.secondary.DARK_GRAY
          }
          secureTextEntry={props.secureTextEntry}
          onChangeText={props.onChangeText}
          blurOnSubmit={props.blurOnSubmit}
          keyboardType={props.keyboardType || 'default'}
          returnKeyType={props.returnKeyType}
          underlineColorAndroid="transparent"
          autoFocus={props.autoFocus}
          maxLength={props.maxLength}
          multiline={props.multiline}
          ref={props.getFocus}
          onSubmitEditing={props.setFocus}
          editable={props.editable}
          onBlur={() => setTextInputFocused(false)}
        />
        {props.rightIcon ? (
          <TouchableOpacity
            onPress={() => props.onPressEye()}
            hitSlop={{right: 20, left: 20, top: 10, bottom: 10}}
            style={{justifyContent: 'center', marginRight: 1}}>
            <Image
              source={props.rightIcon}
              style={{
                height: 18,
                width: 26,
                resizeMode: 'contain',
                tintColor: '#6F7281',
              }}
            />
          </TouchableOpacity>
        ) : (
          <View />
        )}
      </View>
      {props.isErrorMsg ? (
        <Text
          style={[
            styles.error,
            {marginHorizontal: props.errorMargin ? props.errorMargin : 10},
          ]}>
          {props.isErrorMsg}
        </Text>
      ) : (
        <View />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  error: {
    fontFamily: font.Montserrat_Regular,
    fontSize: font.SIZE_17,
    color: Colors.primary.RED,
    marginHorizontal: 32,
    bottom: -5,
  },
  text_code: {
    fontFamily: font.Montserrat_SemiBold,
    fontSize: font.SIZE_14,
    color: Colors.primary.BLACK,
    // marginLeft: 5,
  },
  img_down: {
    height: 15,
    width: 13,
  },
  text_label: {
    fontFamily: font.Montserrat_SemiBold,
    fontSize: font.SIZE_16,
    color: Colors.secondary.DARK_BLACK,
    marginBottom: 10,
    marginHorizontal: 2,
  },
  arrow: {
    height: 10,
    width: 10,
    marginLeft: 2,
    transform: [{rotate: '90deg'}],
  },
  view_code: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  text_sign: {
    fontFamily: font.Montserrat_SemiBold,
    fontSize: font.SIZE_14,
    color: Colors.secondary.DARK_BLACK,
    marginVertical: 24,
    marginRight: 10,
  },
});

export default AppInput;
