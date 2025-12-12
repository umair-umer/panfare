import React from 'react';
import {Text, StyleSheet, TouchableOpacity} from 'react-native';
import font from '../theme/fonts';
import Colors from '../theme/colors';
import fonts from '../theme/fonts';
import {Flow} from 'react-native-animated-spinkit';
const AppButton = props => {
  return (
    <TouchableOpacity
      disabled={props?.disabled || props?.isLoading}
      activeOpacity={0.8}
      onPress={() => props.onPress()}
      style={{
        height: props.height ? props.height : 60,
        width: props.width ? props.width : '85%',
        borderRadius: props.borderRadius ? props.borderRadius : 16,
        marginHorizontal: props.marginHorizontal ? props.marginHorizontal : 20,
        marginVertical: props.marginVertical ? props.marginVertical : 0,
        justifyContent: 'center',
        alignSelf: 'center',
        marginTop: props.marginTop,
        marginBottom: props.marginBottom,
        borderWidth: props.borderWidth ? props.borderWidth : null,
        borderColor: props.borderColor,
        backgroundColor: props.backgroundColor
          ? props.backgroundColor
          : Colors.primary.APP_COLOR,
        alignItems: 'center',
        opacity: props?.opacity,
      }}>
      {props?.isLoading ? (
        <Flow
          color={props.color ? props.color : Colors.primary.WHITE}
          size={60}
        />
      ) : (
        <Text
          style={[
            props.textStyle
              ? props.textStyle
              : {
                  fontSize: fonts.SIZE_16,
                  fontFamily: fonts.Montserrat_Medium,
                  textAlign: 'center',
                  color: props.color ? props.color : Colors.primary.WHITE,
                },
          ]}>
          {props.title}
        </Text>
      )}
    </TouchableOpacity>
  );
};
export default AppButton;
