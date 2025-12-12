import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  TextInput,
  Image,
  Dimensions,
} from 'react-native';
import AppButton from '../../../component/commonButton';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';
import imagePath from '../../../theme/imagePath';
import {KeyboardScroll} from '../../../component';

const ReportModal = props => {
  const [message, setMessage] = useState('');
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={props?.modalVisible}>
      <View style={styles.container}>
        <KeyboardScroll>
          <View style={styles.view_sub}>
            <View style={styles.view_contain}>
              <Text style={styles.text_report}>Report</Text>
              <View style={styles.view_report}>
                <TextInput
                  placeholder="Reason ..."
                  placeholderTextColor={Colors.primary.BLACK}
                  style={styles.text_input}
                  value={message}
                  onChangeText={text => {
                    if (text?.length == 1) {
                      text = text?.trim();
                    }
                    text = text.replace(
                      /([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g,
                      '',
                    );
                    setMessage(text);
                  }}
                  multiline
                  maxLength={250}
                />
              </View>
              <Text
                style={{
                  alignSelf: 'flex-end',
                  marginHorizontal: 30,
                  fontSize: 12,
                }}>
                {message?.length + '/250'}
              </Text>
              <TouchableOpacity
                activeOpacity={0.6}
                onPress={() => {
                  props.onCancel();
                }}
                style={styles.view_cancel}>
                <Image
                  source={imagePath.cancel}
                  resizeMode="contain"
                  style={styles.img_cross}
                />
              </TouchableOpacity>

              <AppButton
                opacity={message?.trim() ? 1 : 0.4}
                disabled={message?.trim() ? false : true}
                title={'Submit'}
                marginTop={15}
                marginBottom={15}
                height={50}
                width={'46%'}
                onPress={() => {
                  if (message?.trim()) {
                    props.onSubmit(message);
                    setMessage('');
                  } else {
                    alert('Please enter reason');
                  }
                }}
              />
            </View>
          </View>
        </KeyboardScroll>
      </View>
    </Modal>
  );
};
export default ReportModal;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#00000088',
    justifyContent: 'center',
  },
  view_contain: {
    backgroundColor: Colors.primary.WHITE,
    marginHorizontal: 20,
    borderRadius: 10,
    width: '90%',
  },
  text_report: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_18,
    color: Colors.TEAL,
    textAlign: 'center',
    marginVertical: 20,
  },
  text_input: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_15,
    color: Colors.primary.BLACK,
    textAlignVertical: 'top',
    flex: 1,
  },
  view_report: {
    borderColor: Colors.primary.GRAYISH,
    marginHorizontal: 20,
    borderRadius: 10,
    height: 120,
    padding: 10,
    borderWidth: 1,
  },
  img_cross: {
    height: 30,
    width: 30,
  },
  view_cancel: {
    position: 'absolute',
    top: 10,
    right: 20,
  },
  view_sub: {
    height: Dimensions.get('window').height,
    width: Dimensions.get('window').width,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
