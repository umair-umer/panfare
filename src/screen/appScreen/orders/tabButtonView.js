// TabButtonView.js
import React from 'react';
import {View, TouchableOpacity, Text} from 'react-native';
import styles from './styles';
import Colors from '../../../theme/colors';

const TabButtonView = ({tabType, setTabType}) => {
  return (
    <View style={styles.tabButtonView}>
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={() => setTabType('Placed')}
        style={[
          styles.buttonView,
          {
            backgroundColor:
              tabType === 'Placed'
                ? Colors.primary.WHITE
                : Colors.secondary.SEASHELL,
          },
        ]}>
        <Text
          style={
            tabType === 'Placed' ? styles.orderActiveText : styles.orderText
          }>
          Orders Placed
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={() => setTabType('Received')}
        style={[
          styles.buttonView,
          {
            backgroundColor:
              tabType === 'Received'
                ? Colors.primary.WHITE
                : Colors.secondary.SEASHELL,
          },
        ]}>
        <Text
          style={
            tabType === 'Received' ? styles.orderActiveText : styles.orderText
          }>
          Orders Received
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default TabButtonView;
