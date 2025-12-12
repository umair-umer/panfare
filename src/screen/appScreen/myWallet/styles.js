import {StyleSheet} from 'react-native';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.WHITE,
  },
  image_view: {
    justifyContent: 'center',
    marginHorizontal: 20,
    borderRadius: 15,
    marginBottom: 15,
    marginTop: 20,
    backgroundColor: '#000',
  },
  cardImg: {
    height: 156,
    alignSelf: 'center',
    width: '100%',
  },
  priceText: {
    fontFamily: fonts.Montserrat_Bold,
    fontSize: fonts.SIZE_30,
    color: Colors.primary.WHITE,
    width: '100%',
    textAlign: 'left',
  },
  earnedText: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_14,
    color: Colors.primary.WHITE,
    marginTop: 10,
  },
  renderView: {
    marginVertical: 7,
    marginHorizontal: 20,
    padding: 13,
    backgroundColor: Colors.primary.WHITE,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  profileView: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  profileImg: {
    height: 69,
    width: 69,
    borderRadius: 69,
  },
  userName: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_18,
    color: Colors.secondary.MIDNIGHT,
    // flex:1
  },
  text_price: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_18,
    color: Colors.secondary.DARK_BLUE,
  },
  view_asap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
  },
  img_asap: {
    height: 14,
    width: 14,
    marginRight: 4,
  },
  timeText: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_11,
    color: Colors.secondary.DARK_BLACK,
  },
  line: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.secondary.SEASHELL,
    marginVertical: 7,
    marginLeft: 40,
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
    marginHorizontal: 6,
    flex: 1,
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
  text_asap: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_11,
    color: Colors.secondary.DARK_BLACK,
    // marginHorizontal: 5,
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
  view_order: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  text_cost: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_14,
    color: Colors.secondary.DARK_BLACK,
  },
});

export default styles;
