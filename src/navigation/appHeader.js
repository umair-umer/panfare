import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';
import Colors from '../theme/colors';
import fonts from '../theme/fonts';
const AppHeader = props => {
  return props.navigation.setOptions({
    headerLeft: () => (
      <View
        style={[
          styles.header_view,
          {marginLeft: props.marginLeft ? props.marginLeft : 20},
        ]}>
        {props.leftIcon ? (
          <>
            <TouchableOpacity
              activeOpacity={1}
              hitSlop={styles.hit_style}
              onPress={() => props.leftClick()}>
              <Image
                resizeMode={'contain'}
                source={props.leftImage}
                style={{
                  height: props.heightLeftImg ? props.heightLeftImg : 40,
                  width: props.widthLeftImg ? props.widthLeftImg : 40,
                  alignSelf: 'center',
                }}
              />
            </TouchableOpacity>
          </>
        ) : null}
        <View>
          {props.leftTitle ? (
            <Text
              numberOfLines={1}
              style={{
                fontSize: props.titleSize ? props.titleSize : fonts.SIZE_18,
                // marginLeft: 13,
                // width: '130%',
                fontFamily: fonts.Montserrat_SemiBold,
                color: props.titleColor
                  ? props.titleColor
                  : Colors.primary.BLACK,
              }}>
              {props.leftTitle}
            </Text>
          ) : null}
        </View>
      </View>
    ),

    headerTitle: () => (
      <View style={styles.title}>
        {props.headerTitle ? (
          <Text
            numberOfLines={1}
            style={{
              fontSize: props.titleSize ? props.titleSize : fonts.SIZE_18,
              fontFamily: props.fontFamily
                ? props?.fontFamily
                : fonts.Montserrat_SemiBold,
              color: props.titleColor ? props.titleColor : Colors.primary.BLACK,
            }}>
            {props.Title}
          </Text>
        ) : null}
      </View>
    ),

    headerRight: () => (
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        {props.rightIcon_tow ? (
          <TouchableOpacity
            hitSlop={{left: 10, bottom: 5, top: 5, right: 5}}
            activeOpacity={1}
            onPress={() => props.rightIconClick()}
            style={styles.head_rightOne}>
            <Image
              resizeMode={'contain'}
              source={props.rightIcon}
              style={{
                height: props.heightShareImg ? props.heightShareImg : 40,
                width: props.widthShareImg ? props.widthShareImg : 40,
                marginHorizontal: props.marginHorizontalShareImg
                  ? props.marginHorizontalShareImg
                  : 0,
              }}
            />
          </TouchableOpacity>
        ) : null}
        {props.notificationIcon ? (
          <TouchableOpacity
            hitSlop={{left: 10, bottom: 5, top: 5, right: 5}}
            activeOpacity={1}
            onPress={() => props.notificationClick()}
            style={styles.head_rightOne}>
            <Image
              resizeMode={'contain'}
              source={props.notificationImg}
              style={{
                height: props.heightShareImg ? props.heightShareImg : 40,
                width: props.widthShareImg ? props.widthShareImg : 40,
                marginHorizontal: props.marginHorizontalShareImg
                  ? props.marginHorizontalShareImg
                  : 0,
              }}
            />
            {props?.unreadCount > 0 ? (
              <View style={styles.dot_view}>
                <Text style={styles.text_count}>
                  {props?.unreadCount <= 9 ? props?.unreadCount : '+9'}
                </Text>
              </View>
            ) : (
              <></>
            )}
          </TouchableOpacity>
        ) : null}
        {props.cartIcon ? (
          <TouchableOpacity
            hitSlop={{left: 10, bottom: 5, top: 5, right: 5}}
            activeOpacity={1}
            onPress={() => props.cartClick()}
            style={styles.head_rightOne}>
            <Image
              resizeMode={'contain'}
              source={props.cartImg}
              style={{
                height: props.heightShareImg ? props.heightShareImg : 40,
                width: props.widthShareImg ? props.widthShareImg : 40,
                marginHorizontal: props.marginHorizontalShareImg
                  ? props.marginHorizontalShareImg
                  : 0,
              }}
            />
            {props?.cartCount > 0 ? (
              <View style={styles.dot_view}>
                <Text style={styles.text_count}>
                  {props?.cartCount <= 9 ? props?.cartCount : '+9'}
                </Text>
              </View>
            ) : (
              <></>
            )}
          </TouchableOpacity>
        ) : null}
      </View>
    ),

    headerStyle: {
      height: Platform.OS == 'ios' ? 100 : 90,
      backgroundColor: props.headerBackgroundColor
        ? props.headerBackgroundColor
        : Colors.secondary.CERULEAN_BLUE,
      // backgroundColor: '#e1e1e1',
      elevation: 0,
      shadowOpacity: 0,
    },
  });
};

export default AppHeader;

const styles = StyleSheet.create({
  header_view: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  hit_style: {top: 20, left: 20, right: 20, bottom: 20},
  title: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    // flex: 1,
    marginHorizontal: 30,
  },
  head_rightOne: {
    marginRight: 15,
  },
  userName: {
    color: Colors.primary.WHITE,
    fontSize: fonts.SIZE_16,
    fontFamily: fonts.Montserrat_SemiBold,
    marginLeft: 15,
  },

  dot_view: {
    backgroundColor: Colors.secondary.DARK_BLUE,
    height: 20,
    width: 20,
    borderRadius: 35,
    position: 'absolute',
    right: -5,
    top: -8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text_count: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_11,
    color: Colors.primary.WHITE,
  },
});
