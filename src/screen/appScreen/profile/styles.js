import {Dimensions, StyleSheet} from 'react-native';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.WHITE,
  },
  img_profile: {
    height: 60,
    width: 60,
    borderRadius: 60,
  },
  text_name: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_18,
    color: Colors.primary.BLACK,
  },
  text_number: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_14,
    color: Colors.secondary.SILVER,
    marginTop: 5,
  },
  text_rating: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_14,
    color: Colors.secondary.DARK_BLACK,
    marginHorizontal: 5,
  },
  img_edit: {
    height: 13,
    width: 13,
  },
  view_detail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
  },
  view_edit: {
    backgroundColor: Colors.primary.WHITE,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
    height: 38,
    width: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text_account: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_18,
    color: Colors.secondary.DARK_BLACK,
    marginHorizontal: 20,
  },
  text_title: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_17,
    color: Colors.secondary.DARK_BLACK,
    marginHorizontal: 20,
    flex: 1,
  },
  img_tab: {
    height: 40,
    width: 40,
  },
  img_arrow: {
    height: 15,
    width: 15,
  },
  view_tab: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
    marginHorizontal: 20,
  },
  toggle_img: {
    height: 32,
    width: 56,
  },
  img_start: {
    height: 14,
    width: 14,
  },
  view_rate: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  view_guest: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  view_cancel: {
    backgroundColor: Colors.primary.APP_COLOR,
    borderRadius: 12,
    height: 35,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  text_btn: {
    fontSize: fonts.SIZE_14,
    fontFamily: fonts.Montserrat_Medium,
    color: Colors.primary.WHITE,
  },
});
export default styles;
