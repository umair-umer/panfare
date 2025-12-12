import {
  View,
  Text,
  Dimensions,
  Image,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './styles';
import AppHeader from '../../../navigation/appHeader';
import imagePath from '../../../theme/imagePath';
import {Calendar} from 'react-native-calendars';
import fonts from '../../../theme/fonts';
import Colors from '../../../theme/colors';
import AppButton from '../../../component/commonButton';
import {useDispatch} from 'react-redux';
import {getScheduleListApi} from '../../../appRedux/actions/dishSessionAction';
import moment from 'moment';
import {showToastMessage} from '../../../utils/Toast';

const OrderSchedule = props => {
  const dispatch = useDispatch();
  const {chefId, scheduleData} = props?.route?.params
    ? props?.route?.params
    : false;
  const [selectedSlot, setSelectedSlot] = useState('');
  const [slotsArr, setSlotsArr] = useState([]);
  const [unavailabilityArr, setUnavailabilityArr] = useState([]);
  const [allSlots, setAllSlots] = useState({});
  const [selectedDate, setSelectedDate] = useState('');

  useEffect(() => {
    AppHeader({
      ...props,
      leftIcon: true,
      leftImage: imagePath.backIcon,
      headerTitle: true,
      Title: 'Select Date & Time',
      leftClick: () => {
        props.navigation.goBack();
      },
    });
    methodGetScheduleList();
  }, []);

  useEffect(() => {
    if (scheduleData) {
      setSelectedDate(scheduleData?.order_date?.toString());
      let slotObj = {
        day: scheduleData?.day,
        id: scheduleData?.slot_id,
        startTime: scheduleData?.start_time,
        endTime: scheduleData?.end_time,
        date: scheduleData?.order_date?.toString(),
      };
      setSelectedSlot(slotObj);
    }
    let today = moment().format('YYYY-MM-DD');
    onDayPress({dateString: today});
  }, [scheduleData, allSlots, unavailabilityArr]);

  const methodGetScheduleList = () => {
    let request = {
      type: 'customer',
      chef_id: chefId,
    };

    dispatch(getScheduleListApi(request)).then(res => {
      // console.log('res======>',res);
      if (res && res.data) {
        let slots = {};

        res.data.forEach(day => {
          const dayKey = day.day;
          const daySlot = {
            id: day.id,
            day: day.day,
            startTime: moment(day.start_time, 'HH:mm:ss').format('hh:mm a'),
            endTime: moment(day.end_time, 'HH:mm:ss').format('hh:mm a'),
          };

          if (!slots[dayKey]) {
            slots[dayKey] = [];
          }
          slots[dayKey].push(daySlot);
        });
        setAllSlots(slots);
        setUnavailabilityArr(res?.unavailability);
      }
    });
  };

  const onDayPress = day => {
    const dayOfWeek = moment(day.dateString).format('dddd').toLowerCase();
    setSelectedDate(day.dateString);
    let tempArr = (allSlots[dayOfWeek] || [])?.map(item => {
      let matchedIndex = unavailabilityArr?.findIndex(
        d =>
          d?.slot_id == item?.id &&
          d?.unavailability_date?.toString() == day.dateString,
      );

      if (matchedIndex != -1) {
        return {...item, unavailableSlot: true};
      } else {
        return {...item, unavailableSlot: false};
      }
    });
    setSlotsArr(tempArr);
  };

  const methodConfirmOrder = () => {
    if (!selectedSlot?.startTime && !selectedSlot?.end_time) {
      showToastMessage('Please select slot.');
      return;
    }
    let data = {
      order_date: selectedDate,
      day: selectedSlot?.day,
      start_time: selectedSlot?.startTime,
      end_time: selectedSlot?.endTime,
      orderschedule: 1,
      slot_id: selectedSlot?.id,
    };
    if (props?.route?.params?.methodCb) {
      props?.route?.params?.methodCb(data);
    }
    props.navigation.goBack();
  };

  const methodSelectSlot = item => {
    const selectedSlotEndTime = moment(
      `${selectedDate} ${item.endTime}`,
      'YYYY-MM-DD hh:mm a',
    );
    const currentTime = moment();

    if (selectedSlotEndTime.isBefore(currentTime)) {
      showToastMessage('The selected slot has already ended.');
      return;
    }
    let tempObj = {
      ...item,
      date: selectedDate,
    };
    setSelectedSlot(tempObj);
  };

  const methodCheckSelection = item => {
    if (selectedSlot?.id == item?.id && selectedSlot?.date == selectedDate) {
      return true;
    } else {
      return false;
    }
  };

  const renderTimeItem = ({item}) => {
    return (
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={() => {
          if (!item?.unavailableSlot) {
            methodSelectSlot(item);
          } else {
            showToastMessage('This slot is unavailable');
          }
        }}
        style={[
          styles.view_tab,
          {
            backgroundColor: methodCheckSelection(item)
              ? Colors.secondary.DARK_BLUE
              : Colors.primary.WHITE,
            opacity: item?.unavailableSlot ? 0.3 : 1,
          },
        ]}>
        <Text
          style={[
            styles.text_title,
            {
              color: methodCheckSelection(item)
                ? Colors.primary.WHITE
                : Colors.secondary.DARK_BLACK,
            },
          ]}>
          {item.startTime} - {item.endTime}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.dateText, {marginTop: 20}]}>Select Date</Text>

      <Calendar
        markingType={'simple'}
        minDate={moment().format('YYYY-MM-DD')}
        maxDate={moment().add(2, 'month').format('YYYY-MM-DD')}
        hideExtraDays={true}
        enableSwipeMonths={false}
        monthFormat={'MMMM yyyy'}
        onDayPress={onDayPress}
        markedDates={{
          [selectedDate]: {
            selected: true,
            disableTouchEvent: true,
            selectedColor: Colors.secondary.DARK_BLUE,
          },
        }}
        renderArrow={direction => {
          if (direction == 'left') {
            return (
              <View
                style={{
                  width: Dimensions.get('window').width / 7,
                  alignItems: 'flex-end',
                }}>
                <Image
                  resizeMode={'contain'}
                  style={[styles.img_next, {transform: [{rotate: '180deg'}]}]}
                  source={imagePath.leftArrow}
                />
              </View>
            );
          }
          if (direction == 'right') {
            return (
              <View
                style={{
                  width: Dimensions.get('window').width / 7,
                  alignItems: 'flex-start',
                }}>
                <Image
                  resizeMode={'contain'}
                  style={styles.img_next}
                  source={imagePath.leftArrow}
                />
              </View>
            );
          }
        }}
        style={styles.calendarView}
        theme={{
          selectedDayBackgroundColor: Colors.secondary.DARK_BLUE,
          monthTextColor: Colors.secondary.MIRAGE,
          textMonthFontFamily: fonts.Montserrat_Bold,
          textDayFontFamily: fonts.Montserrat_Medium,
          textDayFontSize: fonts.SIZE_12,
          textSectionTitleColor: Colors.secondary.MIRAGE,
          todayTextColor: Colors.secondary.BLUE_SMOKE,
          textDayHeaderFontFamily: fonts.Montserrat_SemiBold,
          textDayHeaderFontSize: fonts.SIZE_13,
          dayTextColor: Colors.secondary.BLUE_SMOKE,
        }}
      />
      {slotsArr?.length ? (
        <Text style={[styles.dateText, {marginTop: 25, marginBottom: 9}]}>
          Select Time
        </Text>
      ) : (
        <></>
      )}
      <View style={{marginHorizontal: 13, flex: 1}}>
        <FlatList
          data={slotsArr}
          renderItem={renderTimeItem}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          numColumns={2}
        />
      </View>
      <AppButton
        title={scheduleData ? 'Update Schedule' : 'Confirm Schedule'}
        width={'90%'}
        marginBottom={30}
        onPress={() => {
          methodConfirmOrder();
        }}
      />
    </View>
  );
};

export default OrderSchedule;
