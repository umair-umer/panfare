import {
  View,
  Text,
  Dimensions,
  Image,
  FlatList,
  TouchableOpacity,
  BackHandler,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './styles';
import AppHeader from '../../../navigation/appHeader';
import imagePath from '../../../theme/imagePath';
import {Calendar} from 'react-native-calendars';
import fonts from '../../../theme/fonts';
import Colors from '../../../theme/colors';
import AppButton from '../../../component/commonButton';
import {useDispatch, useSelector} from 'react-redux';
import {
  getScheduleListApi,
  setUnavailabilityReqApi,
} from '../../../appRedux/actions/dishSessionAction';
import moment from 'moment';
import {showToastMessage} from '../../../utils/Toast';

const UnAvailableSchedule = props => {
  const dispatch = useDispatch();
  const loaderShow = useSelector(state => state.loading.loadButton);
  const [selectedSlot, setSelectedSlot] = useState([]);
  const [slotsArr, setSlotsArr] = useState([]);
  const [allSlots, setAllSlots] = useState({});
  const [selectedDate, setSelectedDate] = useState('');

  useEffect(() => {
    AppHeader({
      ...props,
      leftIcon: true,
      leftImage: imagePath.backIcon,
      headerTitle: true,
      Title: 'Set Unavailability',
      leftClick: () => {
        if (!loaderShow) {
          props.navigation.goBack();
        }
      },
    });
    if (loaderShow) {
      let backEvent = BackHandler.addEventListener(
        'hardwareBackPress',
        handleBackButtonClick,
      );

      return () => {
        backEvent.remove();
      };
    }
  }, [loaderShow]);

  const handleBackButtonClick = () => {
    return true;
  };

  useEffect(() => {
    methodGetScheduleList();
  }, []);

  useEffect(() => {
    let today = moment().format('YYYY-MM-DD');
    onDayPress({dateString: today});
  }, [allSlots]);

  const methodGetScheduleList = () => {
    let request = {
      type: 'chef',
      chef_id: '',
    };

    dispatch(getScheduleListApi(request)).then(res => {
      // console.log('res------', res);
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

        if (res?.unavailability?.length) {
          let unavailabilityArr = res?.unavailability?.map(item => {
            return {
              id: item?.slot_id,
              selectedDate: item?.unavailability_date,
            };
          });
          // console.log('unavailabilityArr=====',unavailabilityArr);
          setSelectedSlot(unavailabilityArr || []);
        }
      }
    });
  };

  const onDayPress = day => {
    const dayOfWeek = moment(day.dateString).format('dddd').toLowerCase();
    let tempArr = allSlots[dayOfWeek]?.length
      ? allSlots[dayOfWeek]?.map(data => {
          return {...data, selectedDate: day.dateString};
        })
      : [];

    setSlotsArr(tempArr || []);
    setSelectedDate(day.dateString);
  };

  const methodSetUnavailability = () => {
    if (!selectedSlot?.length) {
      showToastMessage('Please select slot.');
      return;
    }

    let modifyArr = selectedSlot?.map(item => {
      return {
        unavailability_date: item?.selectedDate,
        slot_id: item?.id,
      };
    });

    let request = {
      unavailability: JSON.stringify(modifyArr),
    };

    dispatch(setUnavailabilityReqApi(request, props.navigation));
  };

  const methodSelectSlot = item => {
    let tempArr = [...selectedSlot];

    let fIdx = tempArr?.findIndex(
      data => data?.id == item?.id && data?.selectedDate == item?.selectedDate,
    );
    if (fIdx != -1) {
      tempArr?.splice(fIdx, 1);
    } else {
      tempArr?.push(item);
    }
    setSelectedSlot(tempArr);
  };

  const checkSelectionMethod = item => {
    let tempArr = [...selectedSlot];
    let fIdx = tempArr?.findIndex(
      data => data?.id == item?.id && data?.selectedDate == item?.selectedDate,
    );
    return fIdx == -1 ? false : true;
  };

  const methodSelectDayAllSlot = () => {
    const uniqueItems = new Map();
    const combinedArray = [...slotsArr, ...selectedSlot];

    combinedArray.forEach(item => {
      const key = `${item.id}-${item.selectedDate}`;
      if (!uniqueItems.has(key)) {
        uniqueItems.set(key, item);
      }
    });
    const tempArr = Array.from(uniqueItems.values());
    setSelectedSlot(tempArr);
  };

  const renderTimeItem = ({item}) => {
    // console.log('item-------',item);
    return (
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={() => methodSelectSlot(item)}
        style={[
          styles.view_tab,
          {
            backgroundColor: checkSelectionMethod(item)
              ? Colors.secondary.DARK_BLUE
              : Colors.primary.WHITE,
          },
        ]}>
        <Text
          style={[
            styles.text_title,
            {
              color: checkSelectionMethod(item)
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
    <View pointerEvents={loaderShow ? 'none' : 'auto'} style={styles.container}>
      <Text style={[styles.dateText, {marginTop: 20}]}>Select Date</Text>

      <Calendar
        markingType={'simple'}
        minDate={moment().format('YYYY-MM-DD')}
        maxDate={moment().add(90, 'days').format('YYYY-MM-DD')}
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
        <View style={styles.view_row}>
          <Text style={styles.selectText}>Select Time</Text>
          <Text
            onPress={() => {
              methodSelectDayAllSlot();
            }}
            style={styles.allText}>
            Select all
          </Text>
        </View>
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
        title={'Set Unavailability'}
        width={'90%'}
        marginBottom={30}
        onPress={() => {
          methodSetUnavailability();
        }}
        isLoading={loaderShow}
      />
    </View>
  );
};

export default UnAvailableSchedule;
