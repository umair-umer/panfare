import {Dimensions, StyleSheet} from 'react-native';
import fonts from '../../../theme/fonts';
import Colors from '../../../theme/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.WHITE,
  },
  app_bg: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height + 90,
    flex: 1,
  },
  logo_img: {
    width: 150,
    height: 110,
  },
  logo_view: {
    marginTop: 89,
    alignSelf: 'center',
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

  check_view: {
    flexDirection: 'row',
    marginHorizontal: 30,
    alignItems: 'center',
    marginTop: 18,
  },
  uncheckTouch: {
    marginRight: 7,
    alignSelf: 'flex-start',
  },
  uncheck_img: {
    height: 22,
    width: 22,
  },
  agree_text: {
    color: Colors.primary.BLACK,
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_14,
  },
  terms_text: {
    color: Colors.primary.BLACK,
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_14,
    textDecorationLine: 'underline',
  },
  sign_view: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 25,
    marginBottom: 46,
  },
  have_text: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_14,
    color: Colors.primary.BLACK,
  },
  sign_text: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_14,
    color: Colors.primary.BLACK,
    textDecorationLine: 'underline',
  },
});

export default styles;
