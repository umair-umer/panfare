import {StyleSheet} from 'react-native';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.WHITE,
  },
  renderView: {
    flexDirection: 'row',
    marginVertical: 6,
    marginHorizontal: 20,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: Colors.primary.WHITE,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  profileImg: {
    height: 24,
    width: 24,
    borderRadius: 24,
  },
  loremText: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_12,
    color: Colors.secondary.HAITI,
    marginHorizontal: 9,
    flex: 1,
    marginTop: 3,
  },
  titleText: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_14,
    color: Colors.secondary.DARK_BLACK,
    marginHorizontal: 9,
    flex: 1,
  },
  timeText: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_10,
    color: Colors.secondary.STAR_DUST,
    alignSelf: 'flex-end',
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
});

export default styles;
