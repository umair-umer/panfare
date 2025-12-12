import {Dimensions, StyleSheet} from 'react-native';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.WHITE,
  },
  logo_img: {
    width: 150,
    height: 110,
    alignSelf: 'center',
  },
  password_text: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_16,
    color: Colors.secondary.WHITE_GOST,
    textAlign: 'center',
    marginTop: 16,
  },
  button_view: {
    marginTop: '50%',
    marginBottom: 53,
  },
});
export default styles;
