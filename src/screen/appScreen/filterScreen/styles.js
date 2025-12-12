import {Dimensions, StyleSheet} from 'react-native';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: '#04060cd6',
  },
  modal_view: {
    backgroundColor: Colors.primary.WHITE,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    maxHeight: Dimensions.get('window').height - 150,
  },
  contain_view: {
    marginVertical: 17,
    marginHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  filterText: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_18,
    color: Colors.secondary.HAITI,
  },
  commonText: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_18,
    color: Colors.secondary.HAITI,
    marginTop: 20,
  },
  crossImg: {
    height: 22,
    width: 22,
  },
  line_view: {
    borderBottomWidth: 2,
    borderBottomColor: Colors.secondary.MERCURY,
  },
  distanceTextView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  distanceText: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_12,
    color: Colors.primary.WHITE,
  },
  view_input: {
    backgroundColor: Colors.secondary.ICEBERG,
    height: 56,
    alignItems: 'center',
    borderRadius: 16,
    paddingHorizontal: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 11,
  },
  img_down: {
    transform: [{rotate: '90deg'}],
  },
  view_cuisine_row: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  view_cuisine: {
    borderWidth: 1,
    borderColor: Colors.secondary.DARK_BLACK,
    backgroundColor: Colors.secondary.ICEBERG,
    paddingHorizontal: 13,
    paddingVertical: 12,
    alignSelf: 'flex-start',
    borderRadius: 12,
    marginRight: 15,
    marginBottom: 10,
    marginTop: 8,
  },
  view_cancel: {
    position: 'absolute',
    right: 10,
    top: 5,
  },
  starImg: {
    height: 30,
    width: 30,
  },
  view_render: {flexDirection: 'row', marginVertical: 10},
  view_apply: {
    backgroundColor: Colors.primary.APP_COLOR,
    height: 55,
    width: '47%',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  view_clear: {
    backgroundColor: Colors.primary.WHITE,
    height: 55,
    width: '47%',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.secondary.DARK_BLACK,
  },
  view_btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 40,
    marginTop: 25,
  },
  text_btn: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_16,
    color: Colors.primary.WHITE,
  },
  view_dis: {
    backgroundColor: Colors.secondary.DARK_BLUE,
    borderRadius: 20,
    paddingVertical: 3,
    paddingHorizontal: 8,
  },
});

export default styles;
