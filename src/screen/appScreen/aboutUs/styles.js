import {Dimensions, StyleSheet} from 'react-native';
import fonts from '../../../theme/fonts';
import Colors from '../../../theme/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.WHITE,
  },
  logo_view: {
    alignSelf: 'center',
    borderRadius: 13,
  },
  logo_img: {
    height: 96,
    width: 96,
    borderRadius: 13,
  },
  loremText: {
    color: Colors.primary.WHITE,
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_16,
  },
  loremView: {
    marginHorizontal: 24,
    marginTop: 23,
  },
});

export default styles;
