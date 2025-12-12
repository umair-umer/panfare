import {View, Text, Modal, TouchableOpacity, StyleSheet} from 'react-native';
import React from 'react';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
const ShowAddressModal = props => {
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
          <Text style={styles.want_text}>{'Address'}</Text>

          <Text style={styles.text_add}>{props?.data}</Text>
          <TouchableOpacity
            onPress={() => {
              props.onCancel();
            }}
            style={styles.cancel_button}>
            <Text style={styles.button_text}>Ok</Text>
          </TouchableOpacity>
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
    marginBottom: 10,
    // lineHeight: 24,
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
    backgroundColor: Colors.secondary.DARK_BLACK,
    borderRadius: 8,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  deleteTouch: {
    backgroundColor: Colors.secondary.DARK_BLACK,
    borderRadius: 8,
    flex: 1,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text_add: {
    textAlign: 'center',
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_14,
    color: Colors.primary.GREY,
  },
});

export default ShowAddressModal;
