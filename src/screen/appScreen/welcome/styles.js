import {StyleSheet} from 'react-native';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.secondary.DARK_MINT,
  },
  imageView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rightImg: {
    height: 118,
    width: 118,
  },
  congText: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_24,
    color: Colors.primary.WHITE,
    marginTop: 17,
  },
  chefText: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_16,
    color: Colors.primary.WHITE,
    marginTop: 8,
    textAlign: 'center',
    marginBottom: 38,
  },
});
export default styles;
