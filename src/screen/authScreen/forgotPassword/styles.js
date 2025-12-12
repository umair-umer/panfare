import {Dimensions, StyleSheet} from 'react-native';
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
    marginHorizontal: 40,
  },
  button_view: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },
});

export default styles;
