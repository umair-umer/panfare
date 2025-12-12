import {Dimensions, StyleSheet} from 'react-native';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  app_bg: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height + 90,
    flex: 1,
  },
  logo_img: {
    width: 150,
    height: 110,
    alignSelf: 'center',
    marginTop: '25%',
  },
  login_text: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_22,
    color: Colors.primary.BLACK,
    textAlign: 'center',
    marginTop: 19,
  },
  lorem_text: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_16,
    color: Colors.secondary.WHITE_GOST,
    textAlign: 'center',
    marginTop: 13,
  },
  rememberView: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  mainRememberView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 30,
    marginTop: 20,
  },
  uncheckTouch: {
    marginRight: 7,
    alignSelf: 'flex-start',
  },
  uncheck_img: {
    height: 22,
    width: 22,
  },
  rememberText: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_14,
    color: Colors.primary.BLACK,
  },
  forgot_text: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_14,
    color: Colors.primary.BLACK,
    textDecorationLine: 'underline',
  },
  don_text: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_14,
    color: Colors.primary.BLACK,
  },
  signup_text: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_14,
    textDecorationLine: 'underline',
  },
  signup_view: {
    alignSelf: 'center',
    marginTop: 28,
    marginHorizontal: 30,
    marginBottom: 50,
  },
});

export default styles;
