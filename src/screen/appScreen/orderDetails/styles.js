import {StyleSheet} from 'react-native';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.WHITE,
  },
  view_header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  text_title: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_18,
    color: Colors.secondary.DARK_BLACK,
    marginHorizontal: 5,
  },
  view_back: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  text_name: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_18,
    color: Colors.primary.BLACK,
  },
  text_status: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_11,
    color: Colors.primary.WHITE,
  },
  view_status: {
    backgroundColor: Colors.secondary.DARK_BLUE,
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 20,
  },
  img_user: {
    height: 70,
    width: 70,
    borderRadius: 50,
  },
  view_row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 30,
    marginHorizontal: 20,
  },
  mapView: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  titleCuisine: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_12,
    color: Colors.secondary.WHITE_GOST,
  },
  text_uniCode: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: 5,
    color: Colors.primary.GREY,
    marginHorizontal: 5,
  },
  view_border: {
    height: 1,
    width: '90%',
    backgroundColor: Colors.secondary.SEASHELL,
    marginHorizontal: 20,
    marginVertical: 12,
  },
  profileView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
  },
  profileImg: {
    height: 69,
    width: 69,
    borderRadius: 69,
  },
  dishImg: {
    height: 32,
    width: 32,
    borderRadius: 32,
  },
  dishType: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_14,
    color: Colors.secondary.MIDNIGHT,
  },
  DishView: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 10,
  },
  line: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.secondary.SEASHELL,
    marginHorizontal: 30,
    marginVertical: 10,
  },
  text_heading: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_18,
    color: Colors.secondary.DARK_BLACK,
    marginHorizontal: 20,
    marginVertical: 10,
  },
  img_timer: {
    height: 16,
    width: 16,
  },
  view_time: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 6,
  },
  text_time: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_14,
    color: Colors.secondary.DARK_BLACK,
    marginVertical: 5,
  },
  text_order: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_16,
    color: Colors.secondary.DARK_BLACK,
  },
  text_total: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_18,
    color: Colors.secondary.DARK_BLACK,
  },
  view_price: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    justifyContent: 'space-between',
    marginVertical: 5,
  },
  text_policy: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_12,
    color: Colors.secondary.DARK_BLACK,
  },
  view_cancel: {
    marginHorizontal: 20,
    marginBottom: 30,
  },
  img_star: {
    height: 13,
    width: 13,
  },
  view_rate: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary.WHITE,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    borderRadius: 20,
    height: 25,
    position: 'absolute',
    paddingHorizontal: 8,
    bottom: -7,
    alignSelf: 'center',
  },
  text_rate: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_14,
    color: Colors.secondary.DARK_BLACK,
    marginLeft: 4,
  },
});
export default styles;
