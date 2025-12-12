import {StyleSheet} from 'react-native';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.WHITE,
  },
  image_view: {
    alignSelf: 'center',
    marginTop: 25,
  },
  profile_view: {
    borderWidth: 3,
    borderColor: Colors.secondary.DARK_BLACK,
    height: 125,
    width: 125,
    borderRadius: 125,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profile_img: {
    height: 120,
    width: 120,
    borderRadius: 120 / 2,
  },
  profile_Oneview: {
    height: 125,
    width: 125,
    borderRadius: 125 / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },

  profile_oneimg: {
    height: 125,
    width: 125,
    borderRadius: 125 / 2,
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
    marginHorizontal: 20,
  },
  view_input: {
    backgroundColor: Colors.secondary.ICEBERG,
    height: 66,
    alignItems: 'center',
    borderRadius: 16,
    marginHorizontal: 20,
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
  bioInput: {
    height: 158,
    backgroundColor: Colors.secondary.ICEBERG,
    borderRadius: 16,
    marginHorizontal: 20,
    marginTop: 11,
    padding: 15,
    textAlignVertical: 'top',
  },
  scanButton: {
    flexDirection: 'row',
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: Colors.secondary.DARK_BLACK,
    borderRadius: 12,
    paddingHorizontal: 25,
    paddingVertical: 14,
  },
  scanImg: {
    height: 22,
    width: 20,
  },
  scanText: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_16,
    color: Colors.secondary.DARK_BLACK,
    marginLeft: 8,
  },
  doc_img: {
    height: 90,
    width: 120,
  },
  img_cancel: {
    height: 25,
    width: 25,
  },
  view_cross: {
    position: 'absolute',
    top: 5,
    right: 10,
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
    marginHorizontal: 20,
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
  view_id: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    marginVertical: 25,
  },
  view_doc_type: {
    alignItems: 'center',
  },
  text_type: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_14,
    color: Colors.secondary.DARK_BLACK,
    marginBottom: 5,
  },
});
export default styles;
