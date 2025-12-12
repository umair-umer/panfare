import {StyleSheet} from 'react-native';
import fonts from '../../../theme/fonts';
import Colors from '../../../theme/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.WHITE,
  },
  log_view: {
    alignSelf: 'center',
  },
  logo_img: {
    width: 150,
    height: 110,
  },
  lorem_text: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_16,
    color: Colors.secondary.WHITE_GOST,
    textAlign: 'center',
    marginTop: 24,
    lineHeight: 22,
  },
  button_view: {
    width: '100%',
    marginBottom: 20,
    marginTop: 90,
  },
});

export default styles;
