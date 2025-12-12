import {Dimensions, StyleSheet} from 'react-native';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.WHITE,
  },
  profile_view: {
    alignSelf: 'center',
    borderWidth: 2,
    borderColor: Colors.secondary.ASTRONAUT_BLUE,
    borderColor: Colors.secondary.MIRAGE,
    height: 177,
    width: 177,
    borderRadius: 177 / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profile_Oneview: {
    alignSelf: 'center',
    height: 177,
    width: 177,
    borderRadius: 177 / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profile_img: {
    height: 162,
    width: 162,
    borderRadius: 172 / 2,
  },
  profile_oneimg: {
    height: 172,
    width: 172,
    borderRadius: 172 / 2,
  },

  image_view: {
    alignSelf: 'center',
    marginTop: 40,
  },

  view_name_img: {
    backgroundColor: Colors.primary.GREY,
    height: 172,
    width: 172,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userName: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: 90,
    color: Colors.primary.WHITE,
  },
  view_edit: {
    borderColor: Colors.secondary.GRAYSH,
    borderWidth: 1,
    borderRadius: 8,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    height: 32,
    paddingHorizontal: 10,
    marginTop: 20,
  },
  text_add: {
    fontSize: fonts.SIZE_12,
    fontFamily: fonts.Montserrat_Regular,
    color: Colors.primary.BLACK,
    marginLeft: 5,
  },
  cuisineText: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_16,
    color: Colors.secondary.DARK_BLACK,
    marginHorizontal: 29,
  },
  view_input: {
    backgroundColor: Colors.secondary.ICEBERG,
    height: 66,
    alignItems: 'center',
    borderRadius: 16,
    marginHorizontal: 27,
    paddingHorizontal: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 11,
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
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_14,
    color: Colors.secondary.DARK_BLACK,
  },
  view_cuisine: {
    borderWidth: 1,
    borderColor: Colors.secondary.DARK_BLACK,
    backgroundColor: Colors.secondary.ICEBERG,
    paddingHorizontal: 13,
    paddingVertical: 14,
    alignSelf: 'flex-start',
    borderRadius: 12,
    marginRight: 15,
    marginBottom: 10,
  },
  view_cuisine_row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 29,
    flexWrap: 'wrap',
  },
  img_delete: {
    height: 25,
    width: 25,
  },
  view_cancel: {
    position: 'absolute',
    right: 5,
    top: -5,
  },
});
export default styles;
