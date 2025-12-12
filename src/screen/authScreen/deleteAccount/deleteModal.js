import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import React from 'react';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
const DeleteModal = props => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={props.visible}
      onRequestClose={() => {
        props.onCancel(false);
      }}>
      <View style={styles.modal_container}>
        <View style={styles.modal_view}>
          <Text style={styles.want_text}>
            Are you sure you want to delete your account?
          </Text>

          <View style={styles.button_view}>
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() => {
                props.onCancel();
              }}
              style={styles.cancel_button}>
              <Text style={styles.button_text}>Cancel</Text>
            </TouchableOpacity>
            <View style={{width: 20}} />
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.deleteTouch}
              onPress={() => {
                props.onConfirm();
              }}>
              <Text style={styles.button_text}>Confirm</Text>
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
    backgroundColor: '#04060cd6',
  },

  modal_view: {
    marginHorizontal: 18,
    borderRadius: 16,
    paddingVertical: 23,
    paddingHorizontal: 25,
    backgroundColor: Colors.primary.WHITE,
  },
  want_text: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_16,
    color: '#3B4750',
    textAlign: 'center',
    marginVertical: 13,
    lineHeight: 24,
  },
  button_view: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 23,
  },
  button_text: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_16,
    color: Colors.primary.WHITE,
  },

  cancel_button: {
    backgroundColor: Colors.secondary.WHITE_GOST,
    borderRadius: 8,
    height: 44,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteTouch: {
    backgroundColor: Colors.primary.APP_COLOR,
    borderRadius: 8,
    flex: 1,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default DeleteModal;
