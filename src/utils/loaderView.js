import React from 'react';
import {
  View,
  StyleSheet,
  ActivityIndicator,
  Platform,
  Modal,
} from 'react-native';
import {useSelector} from 'react-redux';
import Colors from '../theme/colors';
import {CircleFade} from 'react-native-animated-spinkit';

const LoaderView = props => {
  const loaderShow = useSelector(state => state.loading.show);

  return loaderShow ? (
    <>
      {Platform.OS == 'ios' ? (
        <View style={styles.container}>
          <CircleFade
            color={props.color ? props.color : Colors.secondary.DARK_BLACK}
            size={70}
          />
        </View>
      ) : (
        <Modal
          animationType="fade"
          transparent={true}
          visible={loaderShow}
          onRequestClose={() => {}}>
          <View style={styles.container}>
            <CircleFade
              color={props.color ? props.color : Colors.secondary.DARK_BLACK}
              size={70}
            />
          </View>
        </Modal>
      )}
    </>
  ) : (
    <View />
  );
};

export default LoaderView;

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    position: 'absolute',
    height: '100%',
    width: '100%',
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 5,
  },
});
