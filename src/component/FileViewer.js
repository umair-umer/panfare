// import React, {useState} from 'react';
// import {
//   View,
//   StyleSheet,
//   Modal,
//   Dimensions,
//   TouchableOpacity,
//   Image,
//   Platform,
//   ActivityIndicator,
// } from 'react-native';
// import ImageLoadView from '../utils/imageLoadView';
// import imagePath from '../theme/imagePath';
// import ImageZoom from 'react-native-image-pan-zoom';
// import Video from 'react-native-video';
// import { showToastMessage } from '../utils/Toast';
// const FileViewer = props => {
//   const [videoLoad, setVideoLoad] = useState(false);

//   return (
//     <Modal
//       transparent={true}
//       visible={props.modalVisible}
//       onRequestClose={() => {
//         props.close();
//       }}>
//       <View style={styles.container}>
//         {props?.data?.type == 'video' ? (
//           <View
//             style={{
//               height: Dimensions.get('window').height,
//               width: '100%',
//               alignItems:'center',justifyContent:'center'
//             }}>
//             <Video
//               source={{uri: props?.data?.video}}
//               onError={() => {
//                 showToastMessage('Invalid video');
//                 props.close();
//               }} // Callback when video cannot be loaded
//               style={{
//                 height: Dimensions.get('window').height / 2,
//                 width: '100%',
//               }}
//               onLoadStart={() => {
//                 setVideoLoad(true);
//               }}
//               onLoad={() => {
//                 setVideoLoad(false);
//               }}
//               controls={true}
//             />
//             {videoLoad ? (
//               <View
//                 style={{
//                   position: 'absolute',
//                   top: '50%',
//                   left: 0,
//                   bottom: 0,
//                   right: 0,
//                 }}>
//                 <ActivityIndicator size="large" />
//               </View>
//             ) : (
//               <></>
//             )}
//           </View>
//         ) : (
//           <ImageZoom
//             cropWidth={Dimensions.get('window').width}
//             cropHeight={Dimensions.get('window').height - 200}
//             imageWidth={Dimensions.get('window').width}
//             imageHeight={Dimensions.get('window').height - 200}
//             maxScale={5}
//             minScale={1}>
//             <ImageLoadView
//               resizeMode="contain"
//               style={styles.view_image}
//               source={{uri: props?.data}}
//             />
//           </ImageZoom>
//         )}
//         <TouchableOpacity
//           activeOpacity={0.6}
//           onPress={() => {
//             props.close();
//           }}
//           style={styles.view_close}>
//           <Image
//             source={imagePath.closeRed}
//             style={styles.img_cancel}
//             resizeMode="contain"
//           />
//         </TouchableOpacity>
//       </View>
//     </Modal>
//   );
// };
// export default FileViewer;
// const styles = StyleSheet.create({
//   container: {
//     height: Dimensions.get('window').height,
//     width: Dimensions.get('window').width,
//     backgroundColor: '#000',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   view_image: {
//     height: Dimensions.get('window').height - 200,
//     width: Dimensions.get('window').width,
//   },
//   view_close: {
//     alignSelf: 'flex-end',
//     right: 20,
//     position: 'absolute',
//     top: Platform.OS == 'ios' ? 60 : 30,
//     zIndex: 1,
//   },
//   img_cancel: {
//     height: 40,
//     width: 40,
//   },
// });
