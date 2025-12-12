import {Dimensions, StyleSheet} from 'react-native';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.WHITE,
  },
  text_title: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_18,
    color: Colors.secondary.DARK_BLACK,
    marginHorizontal: 28,
    marginVertical: 15,
  },
  imh_place: {
    height: 65,
    width: 65,
  },
  view_placeholder: {
    borderWidth: 1,
    borderColor: Colors.secondary.WHITE_GOST,
    height: 105,
    width: Dimensions.get('window').width / 3 - 24,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderStyle: 'dashed',
    marginHorizontal: 1,
  },
  selected_img: {
    height: 105,
    // width:105,
    width: Dimensions.get('window').width / 3 - 24,
    borderRadius: 20,
    marginHorizontal: 1,
  },
  view_row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 23,
    marginTop: 30,
    marginBottom: 25,
    // backgroundColor:'red'
  },
  img_add: {
    height: 30,
    width: 30,
  },
  view_add: {
    position: 'absolute',
    alignSelf: 'center',
    bottom: -15,
  },
  view_cross: {
    position: 'absolute',
    top: -8,
    right: -5,
  },
  view_input: {
    backgroundColor: Colors.secondary.ICEBERG,
    height: 66,
    alignItems: 'center',
    borderRadius: 16,
    marginHorizontal: 28,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 11,
    flex: 1,
  },
  text_input: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_14,
    color: Colors.secondary.DARK_GRAY,
  },
  img_down: {
    transform: [{rotate: '90deg'}],
  },
  text_cuisine: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_16,
    color: Colors.secondary.DARK_BLACK,
    marginHorizontal: 30,
    marginTop: 8,
  },
  view_key: {
    backgroundColor: Colors.primary.APP_THEME_TWO,
    paddingHorizontal: 8,
    // height: 35,
    marginVertical: 5,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    marginHorizontal: 3,
    flexDirection: 'row',
    paddingVertical: 8,
  },
  view_flx: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginHorizontal: 25,
  },
  text_key: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_14,
    color: Colors.primary.WHITE,
    marginHorizontal: 5,
  },
  img_cross: {
    height: 20,
    width: 20,
  },
});

export default styles;
