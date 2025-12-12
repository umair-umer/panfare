import React from 'react';
import {
  SafeAreaView,
  Text,
  StyleSheet,
  TouchableOpacity,
  View,
  Image,
} from 'react-native';
import Colors from '../theme/colors';
import fonts from '../theme/fonts';
import imagePath from '../theme/imagePath';
import {cameraPermissions, galleryPermissions} from './appPermissions';
import ImageCropPicker from 'react-native-image-crop-picker';
import {messages} from './permissionMessage';
import {alert} from '../utils/alertController';

const ImageController = props => {
  const {mediaType, onSuccess} = props.route.params;

  const onComplete = res => {
    onSuccess(res);
    props.navigation.goBack(null);
  };

  const onCamera = () => {
    cameraPermissions(status => {
      if (status) {
        if (mediaType == 'video') {
          ImageCropPicker.openCamera({
            loadingLabelText: messages.IMAGE_PROCESSING,
            mediaType: 'video',
          })
            .then(response => {
              onComplete(response);
            })
            .catch(e => {
              if (e.message == 'Cannot find image data') {
                alert('Please select a valid file.');
              }
            });
        } else {
          ImageCropPicker.openCamera({
            loadingLabelText: messages.IMAGE_PROCESSING,
            mediaType: 'photo',
            compressImageQuality: 0.1,
          }).then(response => {
            ImageCropPicker.openCropper({
              path: response?.path,
              width: response?.width,
              height: response?.height,
              // cropperCircleOverlay: isCircle || false,
              freeStyleCropEnabled: true,
              compressImageQuality: 0.1,
            })
              .then(resCrop => {
                onComplete(resCrop);
              })
              .catch(e => {
                if (e.message == 'Cannot find image data') {
                  alert('Please select a valid file.');
                }
              });
          });
        }
      }
    });
  };

  const onGallery = () => {
    galleryPermissions(status => {
      if (status) {
        if (mediaType == 'video') {
          ImageCropPicker.openPicker({
            mediaType: 'video',
            loadingLabelText: messages.IMAGE_PROCESSING,
          })
            .then(response => {
              onComplete(response);
            })
            .catch(e => {
              if (e.message == 'Cannot find image data') {
                alert(messages.FILE_ERROR);
              }
            });
        } else {
          ImageCropPicker.openPicker({
            mediaType: 'photo',
            loadingLabelText: messages.IMAGE_PROCESSING,
            compressImageQuality: 0.1,
          }).then(response => {
            ImageCropPicker.openCropper({
              path: response?.path,
              width: response?.width,
              height: response?.height,
              // cropperCircleOverlay: isCircle || false,
              freeStyleCropEnabled: true,
              compressImageQuality: 0.1,
            })
              .then(resCrop => {
                onComplete(resCrop);
              })
              .catch(e => {
                if (e.message == 'Cannot find image data') {
                  alert(messages.FILE_ERROR);
                }
              });
          });
        }
      }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => props.navigation.goBack()}
        style={{flex: 1}}
      />
      <View style={styles.mainView}>
        <View style={styles.view_spereder} />
        <Text
          style={[
            styles.textTitle,
            {marginTop: 10, fontFamily: fonts.Montserrat_SemiBold},
          ]}>
          Choose an action
        </Text>
        <TouchableOpacity
          onPress={() => {
            onCamera();
          }}
          style={styles.cameraView}>
          <Image
            source={imagePath.camera_pic}
            resizeMode="contain"
            style={styles.img_media}
          />
          <Text style={styles.textTitle}>Camera</Text>
        </TouchableOpacity>
        <View style={styles.separator} />
        <TouchableOpacity
          onPress={() => {
            onGallery();
          }}
          style={styles.cameraView}>
          <Image
            source={imagePath.image_gallery}
            resizeMode="contain"
            style={styles.img_media}
          />
          <Text style={styles.textTitle}>Gallery</Text>
        </TouchableOpacity>
        <View style={styles.separator} />
        <TouchableOpacity
          onPress={() => props.navigation.goBack()}
          style={styles.cameraView}>
          <Image
            source={imagePath.cancel}
            resizeMode="contain"
            style={[styles.img_media, {tintColor: 'black'}]}
          />
          <Text style={styles.textTitle}>Cancel</Text>
        </TouchableOpacity>
        <View style={{height: 10}} />
      </View>
    </SafeAreaView>
  );
};
export default ImageController;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#00000055',
  },
  mainView: {
    position: 'absolute',
    bottom: 0,
    backgroundColor: Colors.primary.WHITE,
    width: '100%',
    alignItems: 'center',
    alignSelf: 'center',
    // borderTopLeftRadius: 10,
    // borderTopRightRadius: 10,
  },
  cameraView: {
    height: 50,
    alignItems: 'center',
    width: '100%',
    flexDirection: 'row',
    paddingHorizontal: 20,
  },
  textTitle: {
    color: Colors.primary.BLACK,
    fontFamily: fonts.Montserrat_Regular,
    fontSize: fonts.SIZE_16,
    marginHorizontal: 10,
  },
  separator: {
    height: 1,
    backgroundColor: Colors.primary.GREY,
    width: '100%',
  },
  img_media: {
    height: 25,
    width: 25,
  },
  view_spereder: {
    height: 8,
    backgroundColor: Colors.primary.GREY,
    width: 50,
    borderRadius: 10,
    marginTop: 10,
  },
});
