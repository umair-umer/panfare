import {Dimensions, Platform, StyleSheet} from 'react-native';
import fonts from '../../../theme/fonts';
import Colors from '../../../theme/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.WHITE,
  },
  logo_view: {
    marginTop: 100,
    alignSelf: 'center',
  },
  login_text: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_24,
    color: Colors.primary.BLACK,
    textAlign: 'center',
    marginTop: 19,
  },
  lorem_text: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_14,
    color: Colors.secondary.WHITE_GOST,
    textAlign: 'center',
    marginTop: 13,
  },
  button_view: {
    position: 'absolute',
    width: '100%',
    bottom: 90,
  },
});

export default styles;
