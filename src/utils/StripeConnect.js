import React, {useState} from 'react';
import {Modal, SafeAreaView} from 'react-native';
import WebView from 'react-native-webview';

const StripeConnect = props => {
  let {stripe_url, visible, onCompletion} = props;
  const [modalVisible, setModalVisible] = useState(visible);
  // console.log('stripe_url===============',stripe_url);
  return (
    <Modal transparent visible={modalVisible}>
      <SafeAreaView style={{flex: 1}}>
        <WebView
          source={{
            uri: stripe_url,
          }}
          style={{flex: 1}}
          useWebKit={true}
          startInLoadingState
          onNavigationStateChange={state => {
            // console.log('state=-=-=-=-=->', state);
            if (state.url.includes('/success')) {
              setTimeout(() => {
                onCompletion(true);
                setModalVisible(false);
              }, 2000);
            }

            if (state.url.includes('/error')) {
              setTimeout(() => {
                onCompletion(false);
                setModalVisible(false);
              }, 2000);
            }
          }}
        />
      </SafeAreaView>
    </Modal>
  );
};

export default StripeConnect;
