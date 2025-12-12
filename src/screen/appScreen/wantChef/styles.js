import {StyleSheet} from 'react-native';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.WHITE,
  },
  chefImg: {
    alignSelf: 'center',
    height: 327,
    marginTop: 30,
  },
  loremText: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_16,
    color: Colors.secondary.WHITE_GOST,
    margin: 20,
    textAlign: 'center',
  },
  skipButton: {
    alignSelf: 'center',
    marginTop: 20,
    marginBottom: 50,
  },
  skipText: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_16,
    color: Colors.secondary.HAITI,
    textDecorationLine: 'underline',
  },
});
export default styles;
