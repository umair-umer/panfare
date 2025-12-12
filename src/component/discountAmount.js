import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Image,
  TextInput,
} from 'react-native';
import React, {useState} from 'react';
import fonts from '../theme/fonts';
import Colors from '../theme/colors';
import imagePath from '../theme/imagePath';
import AppButton from './commonButton';
import {IMAGE_URL} from '../appRedux/apis/commonValue';
import ImageLoadView from '../utils/imageLoadView';
import {KeyboardScroll} from '.';
const DiscountAmountModal = props => {
  const [disPrice, setDisPrice] = useState('');

  const methodSubmit = () => {
    if (!disPrice || disPrice == '') {
      alert('Please enter price');
      return;
    }
    if (Number(disPrice) >= Number(props?.data?.sub_total)) {
      alert('Discount price must not be greater than the subtotal price.');
      return;
    }
    // if (Number(disPrice) + 0.5 >= Number(props?.data?.sub_total)) {
    //   alert('Discount price must be less than  0.5 the price.');
    //   return;
    // }
    let req = {
      discount_id: props?.data?.id,
      discount_amount: Number(disPrice),
      discount_request_status: 2,
    };
    props?.onSubmit(req);
    setDisPrice('');
  };
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={props.visible}
      onRequestClose={() => {
        props.onCancel(false);
        setDisPrice('');
      }}>
      <View style={styles.modal_container}>
        <KeyboardScroll>
          <View style={styles.modal_view}>
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() => {
                props.onCancel();
                setDisPrice('');
              }}
              style={styles.cancelButton}>
              <Image
                source={imagePath.closeImg}
                resizeMode="contain"
                style={styles.closeImg}
              />
            </TouchableOpacity>

            {props?.data?.userdetail?.profile_picture ? (
              <ImageLoadView
                source={{
                  uri: IMAGE_URL + props?.data?.userdetail?.profile_picture,
                }}
                style={styles.profileImg}
                resizeMode="cover"
              />
            ) : (
              <Image
                source={imagePath.userLogo}
                style={styles.profileImg}
                resizeMode="contain"
              />
            )}
            <Text style={styles.discountText}>Discount Amount</Text>
            <Text style={styles.amountText}>
              Enter a amount you want to give
            </Text>
            <Text
              style={[
                styles.amountText,
                {fontFamily: fonts.Montserrat_SemiBold},
              ]}>
              {props?.data?.userdetail?.name}
            </Text>
            <View style={styles.inputView}>
              <Image
                source={imagePath.dollarImg}
                resizeMode="contain"
                style={styles.dollarImg}
              />
              <TextInput
                placeholder="00.00"
                style={styles.textInput}
                keyboardType={'numeric'}
                returnKeyType={'done'}
                value={disPrice}
                maxLength={20}
                onChangeText={text => {
                  text = text.replace(/[^0-9.]/g, '');
                  if (text?.length == 1) {
                    text = text?.trim();
                  }
                  if (text?.length == 1 && text == '0') {
                    text = '';
                  }
                  setDisPrice(text);
                }}
              />
            </View>
            <AppButton
              title={'Submit'}
              width={'100%'}
              onPress={() => {
                methodSubmit();
              }}
              marginTop={25}
            />
          </View>
        </KeyboardScroll>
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
    marginHorizontal: 20,
    borderRadius: 16,
    paddingVertical: 23,
    paddingHorizontal: 25,
    backgroundColor: Colors.primary.WHITE,
    marginTop: '40%',
  },
  profileImg: {
    height: 100,
    width: 100,
    borderRadius: 36,
    alignSelf: 'center',
    marginTop: 15,
  },
  discountText: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_18,
    color: Colors.secondary.HAITI,
    textAlign: 'center',
    marginTop: 15,
  },
  amountText: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_14,
    color: Colors.secondary.MIDNIGHT,
    textAlign: 'center',
    marginTop: 5,
  },
  inputView: {
    backgroundColor: Colors.secondary.ICEBERG,
    flexDirection: 'row',
    borderRadius: 16,
    padding: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  textInput: {
    marginHorizontal: 12,
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_14,
    color: Colors.secondary.DARK_BLACK,
    flex: 1,
  },
  dollarImg: {
    height: 40,
    width: 40,
  },
  cancelButton: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
});

export default DiscountAmountModal;
