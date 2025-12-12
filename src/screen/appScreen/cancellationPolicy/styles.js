import {StyleSheet} from 'react-native';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.WHITE,
  },
  refundImg: {
    height: 146,
    width: 146,
    alignSelf: 'center',
    borderRadius: 146,
    marginTop: 20,
  },
  refundText: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_18,
    color: Colors.secondary.HAITI,
    marginHorizontal: 20,
    marginTop: 20,
  },
  loremText: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_16,
    color: Colors.secondary.WHITE_GOST,
    marginHorizontal: 20,
    marginTop: 10,
    lineHeight: 22,
  },
  view_input: {
    backgroundColor: Colors.secondary.ICEBERG,
    height: 56,
    alignItems: 'center',
    borderRadius: 16,
    paddingHorizontal: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 11,
    marginHorizontal: 20,
  },
  img_down: {
    transform: [{rotate: '90deg'}],
  },
});
export default styles;
