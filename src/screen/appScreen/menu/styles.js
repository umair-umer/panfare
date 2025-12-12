import {StyleSheet} from 'react-native';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.WHITE,
  },
  searchView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    marginHorizontal: 20,
    marginTop: 5,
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
  },
  addImg: {
    height: 48,
    width: 48,
    marginLeft: 9,
  },
  mapButton: {
    marginHorizontal: 5,
    paddingHorizontal: 13,
    borderRadius: 50,
    height: 36,
    borderWidth: 1,
    justifyContent: 'center',
    borderColor: Colors.secondary.WHITE_GOST,
  },
  titleText: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_14,
  },
  text_search: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_16,
    color: Colors.primary.BLACK,
    marginHorizontal: 10,
    flex: 1,
  },
  img_product: {
    height: 90,
    width: 90,
    borderRadius: 20,
  },
  text_title: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_16,
    color: Colors.primary.BLACK,
  },
  text_dis: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_10,
    color: Colors.secondary.WHITE_GOST,
    marginVertical: 3,
  },
  text_more: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_11,
    color: Colors.secondary.DARK_BLACK,
    textDecorationLine: 'underline',
  },
  text_price: {
    fontFamily: fonts.Montserrat_Bold,
    fontSize: fonts.SIZE_16,
    color: Colors.secondary.DARK_BLUE,
  },
  text_cate: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_10,
    color: Colors.primary.WHITE,
  },
  view_cate: {
    backgroundColor: Colors.secondary.DARK_MINT,
    borderRadius: 8,
    height: 18,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
    maxWidth: '80%',
  },
  img_more: {
    height: 24,
    width: 24,
  },
  view_cat_row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  view_render: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 2.84,
    elevation: 3,
    backgroundColor: Colors.primary.WHITE,
    padding: 10,
    borderRadius: 20,
  },
  view_flx: {
    flex: 1,
    marginLeft: 10,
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
    textAlign: 'center',
  },
  img_add: {
    height: 100,
    width: 100,
    marginBottom: 20,
  },
});

export default styles;
