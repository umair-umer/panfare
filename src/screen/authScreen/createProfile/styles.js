import {Dimensions, StyleSheet} from 'react-native';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.WHITE,
  },
  bg_img: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height + 90,
    flex: 1,
  },
  profile_view: {
    alignSelf: 'center',
    borderWidth: 2,
    borderColor: Colors.primary.BLACK,
    height: 177,
    width: 177,
    borderRadius: 177,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profile_Oneview: {
    alignSelf: 'center',
    height: 177,
    width: 177,
    borderRadius: 177 / 2,
    alignItems: 'center',
    justifyContent: 'center',
    // borderWidth:1
  },
  profile_img: {
    height: 162,
    width: 162,
    borderRadius: 172 / 2,
  },
  profile_oneimg: {
    height: 172,
    width: 172,
    borderRadius: 172 / 2,
  },
  add_img: {
    width: 41,
    height: 41,
  },
  add_view: {
    position: 'absolute',
    right: -10,
    // top:50
  },
  image_view: {
    alignSelf: 'center',
    marginTop: 30,
  },
  add_text: {
    fontFamily: fonts.Nunito_Bold,
    fontSize: fonts.SIZE_13,
    color: Colors.primary.WHITE,
    textAlign: 'center',
    marginTop: 14,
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
});
export default styles;
