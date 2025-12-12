import {StyleSheet} from 'react-native';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.WHITE,
  },
  renderView: {
    marginHorizontal: 20,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.secondary.SEASHELL,
    padding: 14,
    marginVertical: 6,
  },
  img_tab: {
    height: 34,
    width: 34,
    borderRadius: 34,
  },
  imageView: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  textTitle: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_13,
    color: Colors.secondary.MIDNIGHT,
  },
  dateText: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_12,
    color: Colors.secondary.VAMPIRE_GREY,
  },
  starImgView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starImg: {
    height: 16,
    width: 16,
  },
  ratingText: {
    marginLeft: 5,
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_16,
    color: Colors.secondary.MIDNIGHT,
  },
  countText: {
    fontFamily: fonts.Montserrat_Bold,
    fontSize: fonts.SIZE_34,
    color: Colors.secondary.HAITI,
  },
  countReview: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_12,
    color: Colors.secondary.DARK_BLACK,
    marginTop: 10,
  },
  ratingView: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 10,
  },
  line: {
    height: 109,
    borderRightWidth: 1,
    borderRightColor: Colors.secondary.MOON_MIST,
    marginHorizontal: 21,
  },
  ratingNumberView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 3,
  },
  ratingBox: {
    flex: 1,
    alignItems: 'center',
  },
  ratingNumber: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_12,
    color: Colors.secondary.DARK_BLACK,
  },
  ratingLineView: {
    flex: 1,
    flexDirection: 'row',
    marginLeft: 8,
  },
  ratingLineOne: {
    height: 4,
    borderTopLeftRadius: 50,
    borderBottomLeftRadius: 50,
    backgroundColor: Colors.secondary.DARK_MINT,
  },
  ratingLineTwo: {
    height: 4,
    borderTopRightRadius: 50,
    borderBottomRightRadius: 50,
    backgroundColor: Colors.secondary.MOON_MIST,
  },
  view_rate: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 5,
  },
  view_empty: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  text_empty: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_16,
    color: Colors.primary.BLACK,
  },
});
export default styles;
