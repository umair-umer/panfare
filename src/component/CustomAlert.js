import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import Colors from '../theme/colors'; // Customize the color themes as per your project.
import imagePath from '../theme/imagePath';

const CustomAlert = ({
  visible,
  title,
  message,
  onCancel,
  onConfirm,
  confirmText = 'OK',
  cancelText = 'Cancel',
  showCancel = true,
}) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onCancel} // Android back button handling
    >
      <View style={styles.modalBackground}>
        <View style={styles.alertContainer}>
          <Image
            source={imagePath.logo}
            resizeMode="contain"
            style={{height: 70, marginBottom: 10}}
          />
          {/* {title ? <Text style={styles.title}>{title}</Text> : null} */}
          <Text style={styles.message}>{message}</Text>
          <View style={styles.buttonContainer}>
            {showCancel && (
              <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
                <Text style={styles.cancelText}>{cancelText}</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity style={styles.confirmButton} onPress={onConfirm}>
              <Text style={styles.confirmText}>{confirmText}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  alertContainer: {
    width: '90%',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: Colors.primary.BLACK,
  },
  message: {
    fontSize: 16,
    color: Colors.primary.BLACK,
    textAlign: 'center',
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  cancelButton: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: Colors.secondary.DARK_GRAY,
    borderRadius: 10,
    marginRight: 10,
    height: 40,
    justifyContent: 'center',
  },
  confirmButton: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: Colors.primary.APP_COLOR,
    borderRadius: 10,
    justifyContent: 'center',
    height: 40,
  },
  cancelText: {
    color: Colors.primary.WHITE,
    fontSize: 14,
    textAlign: 'center',
  },
  confirmText: {
    color: Colors.primary.WHITE,
    fontSize: 14,
    textAlign: 'center',
  },
});

export default CustomAlert;
