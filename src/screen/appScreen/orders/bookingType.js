import React from 'react';
import {View, TouchableOpacity, Text} from 'react-native';
import styles from './styles';
import Colors from '../../../theme/colors';
import fonts from '../../../theme/fonts';

const BookingType = ({select, methodChangeBooking}) => {
  return (
    <View style={styles.view_bookingType}>
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={() => {
          methodChangeBooking('upcoming');
        }}
        style={[
          styles.mapButton,
          {
            backgroundColor:
              select === 'upcoming'
                ? Colors.primary.APP_COLOR
                : Colors.primary.WHITE,
          },
        ]}>
        <Text
          style={[
            styles.titleText,
            {
              color:
                select === 'upcoming'
                  ? Colors.primary.WHITE
                  : Colors.secondary.DARK_BLACK,
              fontFamily:
                select === 'upcoming'
                  ? fonts.Montserrat_SemiBold
                  : fonts.Montserrat_Regular,
            },
          ]}>
          Upcoming
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={() => {
          methodChangeBooking('due_later');
        }}
        style={[
          styles.mapButton,
          {
            backgroundColor:
              select === 'due_later'
                ? Colors.primary.APP_COLOR
                : Colors.primary.WHITE,
          },
        ]}>
        <Text
          style={[
            styles.titleText,
            {
              color:
                select === 'due_later'
                  ? Colors.primary.WHITE
                  : Colors.secondary.DARK_BLACK,
              fontFamily:
                select === 'due_later'
                  ? fonts.Montserrat_SemiBold
                  : fonts.Montserrat_Regular,
            },
          ]}>
          Due later
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={() => {
          methodChangeBooking('past');
        }}
        style={[
          styles.mapButton,
          {
            backgroundColor:
              select === 'past'
                ? Colors.primary.APP_COLOR
                : Colors.primary.WHITE,
          },
        ]}>
        <Text
          style={[
            styles.titleText,
            {
              color:
                select === 'past'
                  ? Colors.primary.WHITE
                  : Colors.secondary.DARK_BLACK,
              fontFamily:
                select === 'past'
                  ? fonts.Montserrat_SemiBold
                  : fonts.Montserrat_Regular,
            },
          ]}>
          Past Order
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default BookingType;
