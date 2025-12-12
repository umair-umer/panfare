import {View, Text, ImageBackground, Image} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './styles';
import AppHeader from '../../../navigation/appHeader';
import imagePath from '../../../theme/imagePath';
import {WebView} from 'react-native-webview';
import {
  ABOUT_US,
  PRIVACY_POLICY,
  TERMS_AND_CON,
} from '../../../appRedux/apis/commonValue';
import {useDispatch, useSelector} from 'react-redux';
import {loadingShow} from '../../../appRedux/actions/loadingAction';
import {useHeaderHeight} from '@react-navigation/elements';

const AboutUs = props => {
  const dispatch = useDispatch();
  const headerHeight = useHeaderHeight();
  const loaderShow = useSelector(state => state.loading.show);
  useEffect(() => {
    AppHeader({
      ...props,
      leftIcon: true,
      leftImage: imagePath.backIcon,
      headerTitle: true,
      Title: props.route.params.title ? props.route.params.title : '',
      leftClick: () => {
        props.navigation.goBack();
      },
    });
    dispatch(loadingShow(true));
  }, []);
  return (
    <View style={styles.container}>
      {/* {!loaderShow ? (
        <View style={[styles.logo_view, {marginTop: headerHeight}]}>
          <Image
            source={imagePath.logo_img}
            resizeMode={'cover'}
            style={styles.logo_img}
          />
        </View>
      ) : (
        <></>
      )} */}
      <View style={{flex: loaderShow ? 0 : 1, marginTop: headerHeight}}>
        <WebView
          source={{
            uri:
              props?.route?.params?.title == 'Terms & Conditions'
                ? TERMS_AND_CON
                : props?.route?.params?.title == 'Privacy Policy'
                ? PRIVACY_POLICY
                : ABOUT_US,
          }}
          javaScriptEnabled={true}
          originWhitelist={['']}
          automaticallyAdjustContentInsets={false}
          domStorageEnabled={true}
          scrollEnabled
          scalesPageToFit={true}
          zoomable={true}
          contentMode={'mobile'}
          onLoadStart={() => dispatch(loadingShow(true))}
          onLoad={() => dispatch(loadingShow(false))}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          bounces={false}
        />
      </View>
    </View>
  );
};

export default AboutUs;
