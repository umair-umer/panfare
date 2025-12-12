import {StyleSheet} from 'react-native';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.WHITE,
  },

  renderView: {
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary.WHITE,
    borderRadius: 20,
    marginVertical: 6,
    marginHorizontal: 18,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3.41,
    elevation: 2,
  },
  listImg: {
    height: 97,
    width: 97,
    borderRadius: 20,
  },
  dishNameView: {
    backgroundColor: Colors.secondary.DARK_MINT,
    borderRadius: 20,
    paddingHorizontal: 10,
    alignSelf: 'flex-start',
    paddingVertical: 3,
  },
  dishNameText: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_11,
    color: Colors.primary.WHITE,
  },
  dishTypeText: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_16,
    color: Colors.secondary.DARK_BLACK,
    marginTop: 5,
  },
  addView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  priceText: {
    fontFamily: fonts.Montserrat_Bold,
    fontSize: fonts.SIZE_16,
    color: Colors.secondary.DARK_BLUE,
  },
  addText: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_14,
    color: Colors.secondary.DARK_BLUE,
  },
  addSign: {
    fontFamily: fonts.Montserrat_Bold,
    fontSize: fonts.SIZE_21,
    color: Colors.secondary.DARK_BLUE,
  },
  addButton: {
    borderWidth: 1,
    borderColor: Colors.secondary.DARK_BLUE,
    borderRadius: 8,
    height: 34,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'space-around',
    flexDirection: 'row',
    backgroundColor: Colors.secondary.LITE_BLUE,
  },
  moreText: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_10,
    color: Colors.secondary.WHITE_GOST,
    marginBottom: 2,
  },
  starImg: {
    height: 16,
    width: 16,
  },
  text_more: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_11,
    color: Colors.secondary.DARK_BLACK,
    textDecorationLine: 'underline',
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
  inputView: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    color: Colors.secondary.MERCURY,
    borderRadius: 12,
    flex: 1,
    paddingHorizontal: 15,
    height: 48,
    borderColor: Colors.primary.GREY,
    marginLeft: 10,
  },
  text_search: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_16,
    color: Colors.primary.BLACK,
    marginHorizontal: 10,
    flex: 1,
  },
  img_cross: {
    height: 24,
    width: 24,
  },
  img_back: {
    height: 40,
    width: 40,
  },
  view_header: {
    marginHorizontal: 20,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default styles;
