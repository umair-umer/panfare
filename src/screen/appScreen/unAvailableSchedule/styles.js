import {Dimensions, StyleSheet} from 'react-native';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.WHITE,
  },
  dateText: {
    marginHorizontal: 20,
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_18,
    color: Colors.secondary.HAITI,
  },
  calendarView: {
    borderWidth: 1,
    borderColor: Colors.secondary.MOON_MIST,
    height: 330,
    marginHorizontal: 20,
    borderRadius: 16,
    marginTop: 16,
  },
  img_next: {
    height: 10,
    width: 5,
    tintColor: Colors.secondary.DARK_BLUE,
  },
  view_tab: {
    backgroundColor: Colors.secondary.DARK_BLUE,
    height: 38,
    margin: 7,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    // flex:1,
    borderWidth: 1,
    borderColor: Colors.secondary.GRAYSH,
    width: Dimensions.get('window').width / 2.33,
  },
  text_title: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_12,
    color: Colors.primary.WHITE,
  },
  view_row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
    marginBottom: 9,
    marginHorizontal: 20,
  },
  selectText: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_18,
    color: Colors.secondary.HAITI,
  },
  allText: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_14,
    color: Colors.secondary.DARK_BLUE,
    textDecorationLine: 'underline',
  },
});
export default styles;
