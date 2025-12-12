import {Dimensions, Platform, StyleSheet} from 'react-native';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.WHITE,
  },
  completedView: {
    flexDirection: 'row',
    backgroundColor: Colors.primary.WHITE,
    height: 88,
    alignItems: 'center',
    paddingHorizontal: 25,
  },
  completedText: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_14,
    color: Colors.secondary.DARK_BLACK,
    marginBottom: 5,
  },
  timeText: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_20,
    color: Colors.secondary.DARK_BLACK,
  },
  imageView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
    paddingVertical: 5,
  },
  orderView: {
    backgroundColor: Colors.secondary.DARK_BLACK,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    height: 197,
  },
  orderImg: {
    height: 30,
    width: 30,
    marginHorizontal: 18,
  },
  line: {
    borderBottomWidth: 3,
    borderBottomColor: Colors.secondary.GUN_POWDER,
    width: 60,
    alignSelf: 'center',
    marginVertical: 10,
  },
  orderText: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_16,
    color: Colors.primary.WHITE,
    textAlign: 'center',
  },
  navImg: {
    height: 40,
    width: 40,
  },
  acceptedText: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_14,
    color: Colors.secondary.DARK_MINT,
    textAlign: 'center',
  },
  view_back: {
    left: 20,
    position: 'absolute',
    top: Platform.OS == 'ios' ? 50 : 40,
  },
});

export default styles;
