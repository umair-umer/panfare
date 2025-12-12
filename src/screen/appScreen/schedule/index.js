import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  ScrollView,
  BackHandler,
  Alert,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import AppHeader from '../../../navigation/appHeader';
import imagePath from '../../../theme/imagePath';
import {useDispatch, useSelector} from 'react-redux';
import styles from './styles';
import fonts from '../../../theme/fonts';
import DatePicker from 'react-native-date-picker';
import AppButton from '../../../component/commonButton';
import moment from 'moment';
import Colors from '../../../theme/colors';
import {showToastMessage} from '../../../utils/Toast';
import {
  getScheduleListApi,
  updateScheduleApi,
} from '../../../appRedux/actions/dishSessionAction';
import {AppConstant} from '../../../constants/appconstant';
import CustomAlert from '../../../component/CustomAlert';

const Schedule = props => {
  const dispatch = useDispatch();
  const loaderShow = useSelector(state => state.loading.loadButton);
  const customLoader = useSelector(state => state.loading.show);

  const [endPickerOpen, setEndPickerOpen] = useState(false);
  const [startPickerOpen, setStartPickerOpen] = useState(false);
  const [pickerItem, setPickerItem] = useState({
    time: '',
    index: '',
  });
  const [selectWeek, setSelectWeek] = useState([]);
  const [weekData, setWeekData] = useState([
    {id: 1, title: 'Monday'},
    {id: 2, title: 'Tuesday'},
    {id: 3, title: 'Wednesday'},
    {id: 4, title: 'Thursday'},
    {id: 5, title: 'Friday'},
    {id: 6, title: 'Saturday'},
    {id: 7, title: 'Sunday'},
  ]);
  const [timeScheduleArr, setTimeScheduleArr] = useState([]);
  const [alertVisible, setAlertVisible] = useState(false);
  const handleBackButtonClick = () => {
    return true;
  };
  useEffect(() => {
    AppHeader({
      ...props,
      leftIcon: true,
      leftImage: imagePath.backIcon,
      headerTitle: true,
      Title: 'My Schedule',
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

  useEffect(() => {
    methodGetScheduleList();
  }, []);

  const methodGetScheduleList = () => {
    let request = {
      type: 'chef',
      chef_id: '',
    };

    dispatch(getScheduleListApi(request)).then(res => {
      // console.log('res.data=======',res.data);
      if (res && res.data) {
        const weekDataMap = {
          monday: 1,
          tuesday: 2,
          wednesday: 3,
          thursday: 4,
          friday: 5,
          saturday: 6,
          sunday: 7,
        };

        let selectedDaysMap = {};
        let selectedDays = [];
        let slots = [];

        res.data.forEach(day => {
          const daySlots = {
            day: day.day,
            startTime: new Date(moment(day.start_time, 'HH:mm:ss').format()),
            endTime: new Date(moment(day.end_time, 'HH:mm:ss').format()),
          };
          slots.push(daySlots);

          if (!selectedDaysMap[day.day]) {
            selectedDaysMap[day.day] = true;
            selectedDays.push({
              id: weekDataMap[day.day],
              title: day.day.charAt(0).toUpperCase() + day.day.slice(1),
            });
          }
        });

        const groupedSlots = slots.reduce((acc, slot) => {
          if (!acc[slot.day]) {
            acc[slot.day] = [];
          }
          acc[slot.day].push(slot);
          return acc;
        }, {});

        const selectedDay = res?.data[0]?.day;
        const filteredSlots = groupedSlots[selectedDay] || [];

        setTimeScheduleArr(filteredSlots);
        setSelectWeek(selectedDays);
      }
    });
  };

  const checkDuplicates = slots => {
    const slotSet = new Set();

    for (const slot of slots) {
      const slotString = `${slot.day}-${slot.start_time}-${slot.end_time}`;

      if (slotSet.has(slotString)) {
        return true;
      }
      slotSet.add(slotString);
    }

    return false;
  };

  const methodConfirmSchedule = () => {
    const allSlotsFilled =
      timeScheduleArr?.length &&
      timeScheduleArr.every(slot => slot.startTime && slot.endTime);

    if (!selectWeek?.length) {
      showToastMessage('Please specify a day of the week.');
      return;
    } else if (!timeScheduleArr?.length) {
      showToastMessage('Please add slots.');
      return;
    } else if (!allSlotsFilled) {
      showToastMessage('Please fill all slots.');
      return;
    }

    let request = {
      days: '',
    };

    const formatTime = time => moment(time).format('HH:mm');

    let tempArr = [];
    timeScheduleArr.forEach(slot => {
      selectWeek.forEach(day => {
        tempArr.push({
          day: day.title.toLowerCase(),
          start_time: formatTime(slot.startTime),
          end_time: formatTime(slot.endTime),
        });
      });
    });
    if (checkDuplicates(tempArr)) {
      showToastMessage('Duplicate slots are not allowed.');
      return;
    }
    request.days = JSON.stringify(tempArr);
    // console.log('tempArr=====', request);
    dispatch(updateScheduleApi(request, props.navigation));
  };

  const methodAddSlot = (date, type) => {
    let tempArr = [...timeScheduleArr];
    if (pickerItem?.index != -1) {
      let selectedDate = moment(date).format('hh:mm A');
      if (type == 'start_time') {
        tempArr[pickerItem?.index].startTime = date;
      } else {
        if (!tempArr[pickerItem?.index].startTime) {
          showToastMessage('Fill in the first start time.');
          return;
        }
        const startTime = moment(tempArr[pickerItem?.index].startTime).format(
          'hh:mm A',
        );

        const comparison = moment(startTime, 'hh:mm A').isSameOrAfter(
          moment(selectedDate, 'hh:mm A'),
        );
        if (startTime && comparison) {
          showToastMessage(
            'Please ensure the end time is later than the start time.',
          );
          return;
        }
        tempArr[pickerItem?.index].endTime = date;
      }
    }
    setTimeScheduleArr(tempArr);
  };

  const methodAddMoreSlots = () => {
    let tempArr = [...timeScheduleArr];
    let obj = {
      day: '',
      startTime: '',
      endTime: '',
    };
    tempArr?.push(obj);
    setTimeScheduleArr(tempArr);
  };

  const multiSelectMethod = data => {
    let tempArr = [...selectWeek];
    let idxSelected = tempArr?.findIndex(item => item?.id == data?.id);
    if (idxSelected != -1) {
      tempArr?.splice(idxSelected, 1);
    } else {
      tempArr?.push(data);
    }
    setSelectWeek(tempArr);
  };

  const methodCheckSelection = data => {
    let tempArr = [...selectWeek];
    let idxSelected = tempArr?.findIndex(item => item?.id == data?.id);
    return idxSelected != -1 ? true : false;
  };

  const selectDayRender = ({item, id}) => {
    return (
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={() => multiSelectMethod(item)}
        style={styles.view_tab}>
        <Image
          source={
            methodCheckSelection(item) ? imagePath.check : imagePath.unCheck
          }
          resizeMode="contain"
          style={styles.img_tab}
        />
        <Text style={styles.text_title}>{item?.title}</Text>
      </TouchableOpacity>
    );
  };

  function listHeader() {
    return (
      <>
        <Text
          style={[
            styles.rangesText,
            {marginTop: 25, marginBottom: 20, lineHeight: 25},
          ]}>
          Set your availability {'\n'}Time Ranges
        </Text>
        <Text
          style={[
            styles.rangesText,
            {fontSize: fonts.SIZE_16, marginBottom: 10},
          ]}>
          Day of the Week
        </Text>
      </>
    );
  }

  const methodCheckAllSlotFill = () => {
    const allSlotsFilled = timeScheduleArr.every(
      slot => slot.startTime && slot.endTime,
    );
    return allSlotsFilled;
  };

  function listFooter() {
    return (
      <>
        <View style={styles.lineView} />
        {timeScheduleArr?.length ? (
          <Text
            style={[
              styles.rangesText,
              {fontSize: fonts.SIZE_16, marginTop: 10},
            ]}>
            Time
          </Text>
        ) : (
          <></>
        )}
        {timeScheduleArr?.length ? (
          timeScheduleArr?.map((item, i) => {
            return (
              <View key={i}>
                <View style={styles.view_timer}>
                  <View style={[styles.timeView, {marginRight: 12}]}>
                    <Text style={styles.text_title}>Start Time</Text>
                    <TouchableOpacity
                      onPress={() => {
                        setPickerItem({
                          ...pickerItem,
                          time: item?.startTime,
                          index: i,
                        }),
                          setStartPickerOpen(true);
                      }}
                      style={styles.pickerView}>
                      {item?.startTime ? (
                        <>
                          <Text style={styles.timeText}>
                            {moment(item?.startTime).format('hh : mm')}
                          </Text>
                          <View style={styles.text_bar} />
                          <Text style={styles.timeText}>
                            {moment(item?.startTime).format('A')}
                          </Text>
                          <Image
                            source={imagePath.leftArrow}
                            resizeMode="contain"
                            style={styles.downImg}
                          />
                        </>
                      ) : (
                        <></>
                      )}
                    </TouchableOpacity>
                  </View>

                  <View style={[styles.timeView, {marginLeft: 12}]}>
                    <Text style={styles.text_title}>End Time</Text>
                    <TouchableOpacity
                      onPress={() => {
                        setPickerItem({
                          ...pickerItem,
                          time: item?.endTime,
                          index: i,
                        }),
                          setEndPickerOpen(true);
                      }}
                      style={styles.pickerView}>
                      {item?.endTime ? (
                        <>
                          <Text style={styles.timeText}>
                            {moment(item?.endTime).format('hh : mm')}
                          </Text>
                          <View style={styles.text_bar} />
                          <Text style={styles.timeText}>
                            {moment(item?.endTime).format('A')}
                          </Text>
                          <Image
                            source={imagePath.leftArrow}
                            resizeMode="contain"
                            style={styles.downImg}
                          />
                        </>
                      ) : (
                        <></>
                      )}
                    </TouchableOpacity>
                  </View>
                </View>
                {timeScheduleArr?.length - 1 != i ? (
                  <TouchableOpacity
                    activeOpacity={0.6}
                    onPress={() => {
                      let tempArr = [...timeScheduleArr];
                      tempArr?.splice(i + 1, 1);
                      setTimeScheduleArr(tempArr);
                    }}
                    style={styles.view_remove}>
                    <Text
                      style={[
                        styles.addText,
                        {color: Colors.secondary.RED_MINT},
                      ]}>
                      Delete Time
                    </Text>
                  </TouchableOpacity>
                ) : (
                  <></>
                )}
              </View>
            );
          })
        ) : (
          <></>
        )}
        {methodCheckAllSlotFill() ? (
          <TouchableOpacity
            onPress={() => {
              methodAddMoreSlots();
            }}
            activeOpacity={0.6}
            style={[styles.addButton, {marginBottom: 20}]}>
            <Text style={styles.addText}>
              +{timeScheduleArr?.length ? 'Add More Slots' : 'Add Slots'}
            </Text>
          </TouchableOpacity>
        ) : (
          <></>
        )}
        <TouchableOpacity
          onPress={() => {
            props.navigation.navigate('UnAvailableSchedule');
          }}
          activeOpacity={0.6}
          style={styles.view_unavailable}>
          <Text style={styles.text_unavailable}>Set Unavailability</Text>
        </TouchableOpacity>
      </>
    );
  }
  return (
    <View pointerEvents={loaderShow ? 'none' : 'auto'} style={styles.container}>
      {!customLoader ? (
        <>
          <ScrollView>
            <View style={{marginHorizontal: 20}}>
              <FlatList
                data={weekData}
                renderItem={selectDayRender}
                keyExtractor={(item, index) => index.toString()}
                showsVerticalScrollIndicator={false}
                numColumns={2}
                ListHeaderComponent={listHeader()}
                ListFooterComponent={listFooter()}
                contentContainerStyle={{flexGrow: 1}}
              />
            </View>
          </ScrollView>
          <AppButton
            onPress={() => {
              setAlertVisible(true);
              // Alert.alert(
              //   AppConstant.appName,
              //   'Your schedule will be create and update. Any previously scheduled unavailability will be removed.',
              //   [
              //     {
              //       text: 'Cancel',
              //       onPress: () => console.log('Cancel Pressed'),
              //       style: 'cancel',
              //     },
              //     {text: 'OK', onPress: () =>},
              //   ],
              // );
            }}
            title={'Confirm Schedule'}
            width={'90%'}
            marginTop={20}
            marginBottom={30}
            isLoading={loaderShow}
          />
        </>
      ) : (
        <></>
      )}
      {startPickerOpen && (
        <DatePicker
          modal
          mode="time"
          open={startPickerOpen}
          date={pickerItem?.time ? new Date(pickerItem?.time) : new Date()}
          onConfirm={data => {
            setStartPickerOpen(false);
            methodAddSlot(data, 'start_time');
          }}
          onCancel={() => {
            setStartPickerOpen(false);
          }}
        />
      )}
      {endPickerOpen && (
        <DatePicker
          modal
          mode="time"
          open={endPickerOpen}
          date={pickerItem?.time ? new Date(pickerItem?.time) : new Date()}
          onConfirm={data => {
            setEndPickerOpen(false);
            methodAddSlot(data, 'end_time');
          }}
          onCancel={() => {
            setEndPickerOpen(false);
          }}
        />
      )}
      <CustomAlert
        visible={alertVisible}
        title={AppConstant.appName}
        message="Your schedule will be create and update. Any previously scheduled unavailability will be removed."
        onCancel={() => setAlertVisible(false)}
        onConfirm={() => {
          setAlertVisible(false), methodConfirmSchedule();
        }}
        confirmText="OK"
        cancelText="Cancel"
        showCancel={true}
      />
    </View>
  );
};

export default Schedule;
