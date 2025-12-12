import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Image,
  Dimensions,
  ScrollView,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useSelector} from 'react-redux';
import Colors from '../theme/colors';
import fonts from '../theme/fonts';
import {alert} from '../utils/alertController';
import imagePath from '../theme/imagePath';

const DropDown = props => {
  const [select, setSelect] = useState([]);
  const cuisine_list = useSelector(state => state.session.cuisine_list);
  useEffect(() => {
    if (props?.data) {
      setSelect(props?.data ? props?.data : []);
    }
  }, [props]);
  const methodSelectCuisine = item => {
    let tempArr = [...select];
    let idxSelect = tempArr?.findIndex(i => i?.id == item?.id);
    if (idxSelect != -1) {
      tempArr?.splice(idxSelect, 1);
    } else {
      tempArr?.push(item);
    }
    setSelect(tempArr);
  };

  const checkSelection = item => {
    let tempArr = [...select];
    let idxSelect = tempArr?.findIndex(i => i?.id == item?.id);
    return idxSelect != -1 ? true : false;
  };
  return (
    <Modal transparent={true} visible={props.visible}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.report_text}>Select</Text>
          <ScrollView>
            {cuisine_list?.length ? (
              cuisine_list?.map((item, index) => {
                return (
                  <TouchableOpacity
                    key={index}
                    onPress={() => {
                      methodSelectCuisine(item);
                    }}
                    activeOpacity={0.6}
                    style={styles.view_radio}>
                    <Image
                      source={
                        checkSelection(item)
                          ? imagePath.check
                          : imagePath.unCheck
                      }
                      resizeMode="contain"
                      style={styles.img_radio}
                    />
                    <Text style={styles.cate_text}>{item?.title}</Text>
                  </TouchableOpacity>
                );
              })
            ) : (
              <Text style={styles.text_nodata}>No data found</Text>
            )}
          </ScrollView>
          <TouchableOpacity
            style={[styles.confirm_btn, {opacity: select?.length ? 1 : 0.4}]}
            disabled={select?.length ? false : true}
            activeOpacity={0.6}
            onPress={() => {
              if (!select?.length) {
                // alert('Please select an item');
                return;
              }
              props.confirm(select);
              setSelect([]);
            }}>
            <Text style={styles.confirm_text}>Continue</Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => {
              props.onCancel();
            }}
            style={styles.view_cancel}>
            <Image
              source={imagePath.closeImg}
              resizeMode="contain"
              style={styles.img_cancel}
            />
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default DropDown;

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    backgroundColor: '#000000aa',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    backgroundColor: Colors.primary.WHITE,
    borderRadius: 15,
    width: Dimensions.get('window').width - 40,
    alignSelf: 'center',
    padding: 20,
    shadowColor: Colors.secondary.PORTLAND_ORANGE,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.4,
    shadowRadius: 5.84,
    elevation: 5,
    maxHeight: 400,
  },

  report_text: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_22,
    color: Colors.primary.BLACK,
    textAlign: 'center',
    marginBottom: 30,
  },

  cate_text: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_18,
    color: Colors.primary.BLACK,
    textAlign: 'left',
    marginHorizontal: 10,
  },

  confirm_text: {
    fontFamily: fonts.Montserrat_Bold,
    fontSize: fonts.SIZE_16,
    color: Colors.primary.WHITE,
  },
  confirm_btn: {
    backgroundColor: Colors.primary.APP_COLOR,
    borderRadius: 8,
    height: 50,
    width: '50%',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 30,
  },

  img_cancel: {
    height: 30,
    width: 30,
  },
  img_radio: {
    height: 20,
    width: 20,
  },
  view_cancel: {
    position: 'absolute',
    right: 20,
    top: 20,
  },
  view_radio: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
  },
  text_nodata: {
    fontFamily: fonts.Montserrat_Bold,
    fontSize: fonts.SIZE_16,
    color: Colors.secondary.DARK_BLACK,
    textAlign: 'center',
    marginVertical: 40,
  },
});
