import {StyleSheet} from 'react-native';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.WHITE,
  },
  rangesText: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_18,
    color: Colors.secondary.HAITI,
  },
  view_tab: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 14,
    flex: 1,
  },
  img_tab: {
    height: 22,
    width: 22,
    marginRight: 12,
  },
  text_title: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_16,
    color: Colors.secondary.HAITI,
  },
  lineView: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.secondary.MERCURY,
    marginVertical: 10,
  },
  timeView: {
    flex: 1,
    marginTop: 5,
  },
  timeText: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_16,
    color: Colors.secondary.HAITI,
  },
  pickerView: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 56,
    backgroundColor: Colors.secondary.ICEBERG,
    borderRadius: 16,
    marginTop: 5,
    justifyContent: 'center',
  },
  downImg: {
    transform: [{rotate: '90deg'}],
    height: 14,
    width: 12,
    marginLeft: 10,
  },
  addButton: {
    marginTop: 30,
    alignSelf: 'center',
  },
  addText: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_14,
    color: Colors.secondary.DARK_BLUE,
    textDecorationLine: 'underline',
  },
  text_bar: {
    height: 20,
    width: 1,
    backgroundColor: Colors.secondary.DARK_BLACK,
    marginHorizontal: 7,
    opacity: 0.5,
  },
  view_timer: {flexDirection: 'row', alignItems: 'center', marginVertical: 10},
  view_remove: {
    alignSelf: 'center',
    marginVertical: 10,
  },
  view_unavailable: {
    borderWidth: 1,
    borderColor: Colors.secondary.DARK_BLACK,
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 30,
    alignSelf: 'center',
  },
  text_unavailable: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_14,
    color: Colors.secondary.DARK_BLACK,
  },
});
export default styles;
