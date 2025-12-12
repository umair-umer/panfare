import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Platform,
} from 'react-native';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const TooltipPop = props => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={props?.modalVisible}
      onRequestClose={() => {
        props?.onCancel();
      }}>
      <View style={styles.container}>
        <View style={styles.view_contain}>
          <TouchableOpacity
            onPress={() => {
              props.onEdit();
            }}
            activeOpacity={0.6}
            style={styles.view_delete}>
            <Text style={styles.text_delete}>Edit</Text>
          </TouchableOpacity>
          {props?.data != 1 ? (
            <TouchableOpacity
              onPress={() => {
                props.onDelete();
              }}
              activeOpacity={0.6}
              style={styles.view_delete}>
              <Text style={styles.text_delete}>Delete</Text>
            </TouchableOpacity>
          ) : (
            <></>
          )}
        </View>
        <TouchableOpacity
          onPress={() => {
            props.onCancel();
          }}
          activeOpacity={0.9}
          style={styles.view_cancel}>
          <Text style={[styles.text_delete, {color: Colors.TEAL}]}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};
export default TooltipPop;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#00000088',
    justifyContent: 'flex-end',
  },
  view_contain: {
    backgroundColor: Colors.primary.WHITE,
    marginHorizontal: 10,
    borderRadius: 10,
  },
  view_cancel: {
    backgroundColor: Colors.primary.WHITE,
    marginHorizontal: 10,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    // marginTop: 10,
    marginBottom: Platform.OS == 'ios' ? 25 : 10,
    height: 45,
  },
  text_delete: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_16,
    color: Colors.primary.BLACK,
  },
  view_delete: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.secondary.DARK_BLACK,
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
