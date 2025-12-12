import React from 'react';
import {View, ScrollView as RNScrollView, TextInput as RNTextInput, TouchableWithoutFeedback as RNTouchableWithoutFeedback} from 'react-native';

export function GestureHandlerRootView({children, style}) {
  return <View style={[{flex: 1}, style]}>{children}</View>;
}

export function gestureHandlerRootHOC(Component) {
  return function Wrapped(props) {
    return (
      <GestureHandlerRootView>
        <Component {...props} />
      </GestureHandlerRootView>
    );
  };
}

export function PanGestureHandler({children}) {
  return <View>{children}</View>;
}

export function TapGestureHandler({children}) {
  return <View>{children}</View>;
}

export function LongPressGestureHandler({children}) {
  return <View>{children}</View>;
}

export function FlingGestureHandler({children}) {
  return <View>{children}</View>;
}

export function ScrollView(props) {
  return <RNScrollView {...props} />;
}

export function TextInput(props) {
  return <RNTextInput {...props} />;
}

export function TouchableWithoutFeedback(props) {
  return <RNTouchableWithoutFeedback {...props} />;
}

export const State = {
  UNDETERMINED: 0,
  BEGAN: 2,
  ACTIVE: 4,
  END: 5,
  FAILED: 6,
  CANCELLED: 7,
};

export const Directions = {
  RIGHT: 1,
  LEFT: 2,
  UP: 4,
  DOWN: 8,
};

export default {};
