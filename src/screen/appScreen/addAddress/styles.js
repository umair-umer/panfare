import {StyleSheet} from 'react-native';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.WHITE,
  },
  addressView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 72,
    alignItems: 'center',
    borderRadius: 16,
    marginVertical: 8,
    backgroundColor: Colors.secondary.ICEBERG,
    flex: 1,
    paddingHorizontal: 10,
  },
  addressView1: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 72,
    alignItems: 'center',
    borderRadius: 16,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: Colors.secondary.WHITE_GOST,
    flex: 1,
    paddingHorizontal: 10,
  },
  selectImg: {
    height: 22,
    width: 22,
  },
  text_add: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_16,
    color: Colors.secondary.DARK_BLACK,
    alignSelf: 'center',
    marginBottom: 20,
  },
  text_address: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_14,
    color: Colors.secondary.DARK_BLACK,
    flex: 1,
  },
  img_delete: {
    height: 25,
    width: 25,
  },
  view_row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    flex: 1,
  },
  view_empty: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    marginTop: '60%',
  },
  text_empty: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_16,
    color: Colors.primary.BLACK,
    textAlign: 'center',
  },
});

export default styles;
