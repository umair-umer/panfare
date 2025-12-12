import React from 'react';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

const KeyboardScroll = props => {
  return (
    <KeyboardAwareScrollView
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps={'handled'}
      bounces={false}
      enableAutomaticScroll={true}
      // enableOnAndroid={true}
      {...props}
    />
  );
};

export default KeyboardScroll;
