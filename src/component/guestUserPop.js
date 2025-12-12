import {
  View,
  Text,
  Modal,
  StyleSheet,
  Image,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import React, {useState} from 'react';
import imagePath from '../theme/imagePath';
import fonts from '../theme/fonts';
import Colors from '../theme/colors';
import {useDispatch, useSelector} from 'react-redux';
import {setUserDataPayLoad} from '../appRedux/actions/userSessionAction';
import {SHOW_GUEST_USER_POPUP} from '../appRedux/constants/userSessionType';
import {handleSetRoot} from '../navigation/navigationService';
import {HOME_PAGE_FILTER_DATA} from '../appRedux/constants/dishSessionType';
import {sendToDishReducer} from '../appRedux/actions/dishSessionAction';
const GuestUserPop = () => {
  const dispatch = useDispatch();
  const {showGuestUserPop} = useSelector(state => state.session);
  // console.log('showGuestUserPop--------->', showGuestUserPop);
  return (
    <Modal animationType="fade" transparent={true} visible={showGuestUserPop}>
      <View style={styles.modal_container}>
        <View style={styles.modal_view}>
          <Image
            source={imagePath.logo}
            resizeMode="contain"
            style={styles.img_chef}
          />
          <Text style={styles.text_title}>
            {
              'Register now to enjoy full access to this feature and more. It only takes a moment!'
            }
          </Text>
          <View style={styles.view_btn}>
            <TouchableOpacity
              onPress={() => {
                dispatch(setUserDataPayLoad(SHOW_GUEST_USER_POPUP, false));
              }}
              activeOpacity={0.6}
              style={styles.view_cancel}>
              <Text style={styles.text_btn}>Cancel</Text>
            </TouchableOpacity>
            <View style={{width: 20}} />
            <TouchableOpacity
              onPress={() => {
                dispatch(sendToDishReducer(HOME_PAGE_FILTER_DATA, null));
                global.guestUser = null;
                handleSetRoot({name: 'Login'});
                dispatch(setUserDataPayLoad(SHOW_GUEST_USER_POPUP, false));
              }}
              activeOpacity={0.6}
              style={[
                styles.view_cancel,
                {backgroundColor: Colors.primary.APP_COLOR},
              ]}>
              <Text style={styles.text_btn}>Register</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};
const styles = StyleSheet.create({
  modal_container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#00000099',
  },

  modal_view: {
    backgroundColor: Colors.primary.WHITE,
    padding: 20,
    maxHeight: Dimensions.get('window').height - 150,
    borderRadius: 16,
    marginHorizontal: 20,
  },
  text_title: {
    fontSize: fonts.SIZE_16,
    fontFamily: fonts.Montserrat_Medium,
    color: '#3B4750',
    textAlign: 'center',
    lineHeight: 26,
  },
  img_chef: {
    height: 134,
    width: 134,
    alignSelf: 'center',
  },
  view_cancel: {
    backgroundColor: Colors.secondary.WHITE_GOST,
    borderRadius: 12,
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  text_btn: {
    fontSize: fonts.SIZE_16,
    fontFamily: fonts.Montserrat_Medium,
    color: Colors.primary.WHITE,
  },
  view_btn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 8,
  },
});

export default GuestUserPop;
