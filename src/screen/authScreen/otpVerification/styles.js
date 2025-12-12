import {Dimensions, Platform, StyleSheet} from 'react-native';
import fonts from '../../../theme/fonts';
import Colors from '../../../theme/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.WHITE,
  },
  bg_img: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height + 90,
    flex: 1,
  },

  logo_view: {
    alignSelf: 'center',
    borderRadius: 13,
  },
  logo_img: {
    width: 150,
    height: 110,
  },
  dataView: {
    marginTop: -14,
    backgroundColor: Colors.primary.BLACK,
    flex: 1,
    borderTopEndRadius: 32,
    borderTopStartRadius: 32,
  },
  changeText: {
    fontFamily: fonts.Urbanist_Bold,
    fontSize: fonts.SIZE_26,
    color: Colors.primary.BLACK,
    textAlign: 'center',
    marginTop: 66,
  },
  otpVerificationStyle: {
    color: Colors.primary.BLACK,
    fontSize: fonts.SIZE_22,
    fontFamily: fonts.Montserrat_SemiBold,
    textAlign: 'center',
    marginTop: 19,
  },
  otpInstructionStyle: {
    marginTop: 13,
    fontSize: fonts.SIZE_16,
    fontFamily: fonts.Montserrat_Regular,
    color: Colors.secondary.WHITE_GOST,
    textAlign: 'center',
    lineHeight: 22,
  },
  view_otp: {
    marginTop: 29,
    alignSelf: 'center',
  },
  otpInput: {
    width: Dimensions.get('window').width / 9,
    padding: 0,
  },
  input_box: {
    fontFamily: fonts.Montserrat_Regular,
    color: Colors.primary.BLACK,
    width: 48,
    marginHorizontal: 3.5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.secondary.ICEBERG,
    fontSize: 24,
    textAlign: 'center',
    borderRadius: 8,
    height: 71,
  },
  contDownText: {
    // height: 47,
    fontSize: fonts.SIZE_14,
    fontFamily: fonts.Montserrat_SemiBold,
    color: Colors.primary.BLACK,
    // paddingTop: 15,
    textAlign: 'center',
    marginTop: 48,
  },
  coded_send_view: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 48,
  },
  sec_text: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_14,
    color: Colors.primary.BLACK,
  },
  button_view: {
    marginTop: '30%',
    marginBottom: 20,
  },
});

export default styles;
