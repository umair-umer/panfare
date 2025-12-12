import {
  View,
  Text,
  Modal,
  StyleSheet,
  Image,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import imagePath from '../theme/imagePath';
import fonts from '../theme/fonts';
import Colors from '../theme/colors';
const ChefPopUp = ({onCancel, visible, onConfirm}) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={() => {
        onCancel(false);
      }}>
      <View style={styles.modal_container}>
        <View style={styles.modal_view}>
          <Image
            source={imagePath.chefIcon}
            resizeMode="contain"
            style={styles.img_chef}
          />
          <Text style={styles.text_title}>
            You need to register as a{'\n'}chef to{' '}
            <Text style={{fontFamily: fonts.Montserrat_Bold}}>
              access this functionality.
            </Text>
          </Text>
          <View style={styles.view_btn}>
            <TouchableOpacity
              onPress={() => {
                onCancel(false);
              }}
              activeOpacity={0.6}
              style={styles.view_cancel}>
              <Text style={styles.text_btn}>Cancel</Text>
            </TouchableOpacity>
            <View style={{width: 20}} />
            <TouchableOpacity
              onPress={() => {
                onConfirm();
              }}
              activeOpacity={0.6}
              style={[
                styles.view_cancel,
                {backgroundColor: Colors.secondary.DARK_BLACK},
              ]}>
              <Text style={styles.text_btn}>Confirm</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};
const styles = StyleSheet.create({
  modal_container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#00000099',
  },

  modal_view: {
    backgroundColor: Colors.primary.WHITE,
    padding: 20,
    maxHeight: Dimensions.get('window').height - 150,
    borderRadius: 16,
    marginHorizontal: 20,
  },
  text_title: {
    fontSize: fonts.SIZE_16,
    fontFamily: fonts.Montserrat_SemiBold,
    color: Colors.secondary.DARK_BLACK,
    textAlign: 'center',
    lineHeight: 26,
  },
  img_chef: {
    height: 200,
    width: 134,
    alignSelf: 'center',
  },
  view_cancel: {
    backgroundColor: Colors.secondary.WHITE_GOST,
    borderRadius: 12,
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  text_btn: {
    fontSize: fonts.SIZE_16,
    fontFamily: fonts.Montserrat_Medium,
    color: Colors.primary.WHITE,
  },
  view_btn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 25,
  },
});

export default ChefPopUp;
