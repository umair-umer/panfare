import {
  View,
  Text,
  Modal,
  StyleSheet,
  Image,
  Dimensions,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import React from 'react';
import Swiper from 'react-native-swiper';
import ImageLoadView from '../utils/imageLoadView';
import {IMAGE_URL} from '../appRedux/apis/commonValue';
import imagePath from '../theme/imagePath';
import fonts from '../theme/fonts';
import Colors from '../theme/colors';
import AppButton from './commonButton';
const DescriptionModal = ({onCancel, visible, detail, type, onAddItem}) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={() => {
        onCancel(false);
      }}>
      <View
        style={[
          styles.modal_container,
          {
            backgroundColor: type != 'onlyDetail' ? '#00000033' : '#00000088',
          },
        ]}>
        <TouchableOpacity
          onPress={() => {
            onCancel();
          }}
          activeOpacity={0.6}
          style={{alignSelf: 'center', marginBottom: 10}}>
          <Image
            source={imagePath.cancelWhite}
            resizeMode="contain"
            style={styles.closeImg}
          />
        </TouchableOpacity>
        <View style={styles.modal_view}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={{height: 220}}>
              <Swiper
                style={{height: 220}}
                showsPagination={true}
                loop={true}
                dot={<View style={styles.view_dot} />}
                activeDot={<View style={styles.view_active_dot} />}>
                {detail?.dishimage?.length ? (
                  detail?.dishimage?.map((data, i) => {
                    return (
                      <View key={i}>
                        <ImageLoadView
                          source={{uri: IMAGE_URL + data?.media}}
                          resizeMode="cover"
                          style={styles.slideImg}
                        />
                      </View>
                    );
                  })
                ) : (
                  <></>
                )}
              </Swiper>
            </View>
            <View style={styles.dishNameView}>
              <Text style={styles.dishNameText}>
                {detail?.cuisinetype?.length
                  ? detail?.cuisinetype[0]?.title
                  : ''}
              </Text>
            </View>
            <Text style={styles.dishType}>{detail?.dish_name}</Text>
            <Text style={styles.commonText}>Description</Text>
            <Text style={styles.loremText}>{detail?.description}</Text>
            <Text style={styles.commonText}>Ingredients</Text>
            <Text style={styles.loremText}>{detail?.ingredients}</Text>
            <Text style={styles.commonText}>Estimated Completion Time</Text>
            <Text style={styles.loremText}>{detail?.estimated_time} mins</Text>

            <View>
              <Text style={styles.commonText}>Price</Text>
              <Text style={styles.loremText}>${detail?.price}</Text>
            </View>
            {type == 'onlyDetail' ? (
              <></>
            ) : (
              // <View style={{marginBottom: 30}}>
              //   <Text style={styles.commonText}>Price</Text>
              //   <Text style={styles.loremText}>${detail?.price}</Text>
              // </View>
              <AppButton
                title={'Add Item'}
                width={'100%'}
                marginTop={20}
                marginBottom={30}
                onPress={() => {
                  onAddItem();
                }}
              />
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};
const styles = StyleSheet.create({
  modal_container: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: '#00000011',
  },

  modal_view: {
    backgroundColor: Colors.primary.WHITE,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 18,
    // flex: 1,
    maxHeight: Dimensions.get('window').height - 150,
  },
  slideImg: {
    height: 210,
    width: '100%',
    borderRadius: 20,
  },
  dishNameView: {
    backgroundColor: Colors.secondary.DARK_MINT,
    borderRadius: 12,
    paddingHorizontal: 10,
    alignSelf: 'flex-start',
    height: 24,
    justifyContent: 'center',
    marginVertical: 10,
  },
  dishNameText: {
    fontFamily: fonts.Montserrat_Medium,
    fontSize: fonts.SIZE_14,
    color: Colors.primary.WHITE,
  },
  dishType: {
    fontFamily: fonts.Montserrat_Bold,
    fontSize: fonts.SIZE_20,
    color: Colors.secondary.MIRAGE,
    marginVertical: 5,
  },
  commonText: {
    fontFamily: fonts.Montserrat_SemiBold,
    fontSize: fonts.SIZE_14,
    color: Colors.secondary.MIRAGE,
    marginVertical: 5,
  },
  loremText: {
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_14,
    color: Colors.secondary.WHITE_GOST,
    marginBottom: 8,
  },
  view_dot: {
    backgroundColor: Colors.primary.WHITE,
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 3,
    marginRight: 3,
    marginTop: 3,
    marginBottom: 3,
    opacity: 0.32,
  },
  view_active_dot: {
    backgroundColor: Colors.primary.WHITE,
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 3,
    marginRight: 3,
    marginTop: 3,
    marginBottom: 3,
  },
});

export default DescriptionModal;
