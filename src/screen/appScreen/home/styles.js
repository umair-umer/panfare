import {StyleSheet} from 'react-native';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.WHITE,
    // paddingHorizontal: 20,
  },
  headerView: {
    flexDirection: 'row',
    alignItems: 'center',
    // marginTop: 52,
    marginHorizontal: 20,
  },
  mapTouch: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mapPin: {
    // tintColor: Colors.secondary.DARK_BLUE,
    height: 16,
    width: 12,
  },
  colchesterText: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_14,
    color: Colors.secondary.MIDNIGHT,
    marginHorizontal: 4,
  },
  downArrow: {
    height: 20,
    width: 20,
    // transform: [{rotate: '90deg'}],
    marginTop: 2,
    tintColor: '#3c4650',
    // marginRight:5
    // backgroundColor:'red'
  },
  addText: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_12,
    color: Colors.secondary.DARK_BLACK,
    // marginTop: 6,
  },
  notification_icon: {
    height: 20,
    width: 20,
    tintColor: '#3c4650',
  },
  searchView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 10,
    marginHorizontal: 20,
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
  filterImg: {
    height: 48,
    width: 48,
    marginLeft: 9,
  },
  chefText: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_18,
    color: Colors.secondary.HAITI,
    marginBottom: 10,
    marginHorizontal: 20,
  },
  renderView: {
    backgroundColor: Colors.primary.WHITE,
    borderRadius: 20,
    marginVertical: 9,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
    marginHorizontal: 20,
  },
  listImg: {
    height: 134,
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    width: '100%',
  },
  userImg: {
    height: 40,
    width: 40,
    borderRadius: 40,
    marginRight: 7,
  },
  nameText: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_16,
    color: Colors.secondary.MIDNIGHT,
  },
  dishName: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_12,
    color: Colors.secondary.WHITE_GOST,
  },
  text_uniCode: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: 5,
    color: Colors.secondary.WHITE_GOST,
    marginHorizontal: 5,
  },
  userView: {
    flexDirection: 'row',
    flex: 1,
  },
  starImg: {
    height: 15,
    width: 15,
  },
  view_flx: {flex: 1, flexDirection: 'row', padding: 11, alignItems: 'center'},
  view_cuisine: {
    flexDirection: 'row',
    alignItems: 'center',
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
  wrapper: {
    height: 134,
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
  view_dot: {
    backgroundColor: Colors.primary.WHITE,
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 3,
    marginRight: 3,
    marginTop: 3,
    marginBottom: 3,
    opacity: 0.32,
    top: 15,
  },
  view_active_dot: {
    backgroundColor: Colors.primary.WHITE,
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 3,
    marginRight: 3,
    marginTop: 3,
    marginBottom: 3,
    top: 15,
  },
  view_dotFilter: {
    backgroundColor: Colors.secondary.DARK_BLUE,
    height: 12,
    width: 12,
    top: 8,
    right: 8,
    position: 'absolute',
    borderRadius: 20,
  },
  view_rating: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    // marginTop:5,
    marginLeft: 4,
  },
  view_row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
    // marginHorizontal:10
    // backgroundColor:'red'
  },
  view_count_notif: {
    height: 18,
    width: 18,
    borderRadius: 20,
    backgroundColor: Colors.secondary.DARK_BLUE,
    position: 'absolute',
    right: -9,
    top: -5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  view_count_cart: {
    height: 25,
    width: 25,
    borderRadius: 20,
    backgroundColor: Colors.secondary.DARK_BLUE,
    position: 'absolute',
    right: -5,
    top: -10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text_unread: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_11,
    color: Colors.primary.WHITE,
  },
  view_more: {
    alignItems: 'flex-end',
  },
  img_more: {
    height: 28,
    width: 28,
  },
  img_cart: {
    width: 50,
    height: 50,
    backgroundColor: Colors.primary.GREY,
    borderRadius: 25,
  },
});
export default styles;
