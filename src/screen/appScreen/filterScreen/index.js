import React, {useEffect, useMemo, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Dimensions,
  ScrollView,
} from 'react-native';
import SliderBarView from '../../../component/sliderBarView';
import imagePath from '../../../theme/imagePath';
import DropDown from '../../../component/dropDown';
import styles from './styles';
import Colors from '../../../theme/colors';
import AppButton from '../../../component/commonButton';
import RatingComponent from '../../../component/RatingComponent';
import {useDispatch, useSelector} from 'react-redux';
import {getCuisineListApi} from '../../../appRedux/actions/userSessionAction';
import {sendToDishReducer} from '../../../appRedux/actions/dishSessionAction';
import {HOME_PAGE_FILTER_DATA} from '../../../appRedux/constants/dishSessionType';

const FilterScreen = props => {
  const dispatch = useDispatch();
  const {homePageFilterData} = useSelector(state => state.dishSession);
  const ScreenWidth = Dimensions.get('screen').width;
  const [showDropDown, setShowDropDown] = useState(false);
  const [selectRating, setSelectRating] = useState(0);
  const [distance, setDistance] = useState([0, 100]);
  const [cuisine, setCuisine] = useState([]);

  useEffect(() => {
    dispatch(getCuisineListApi());
    if (homePageFilterData) {
      setSelectRating(homePageFilterData?.rating?.toString());
      setCuisine(homePageFilterData?.cuisineArr);
      setDistance(homePageFilterData?.distance);
    }
  }, []);

  const methodApplyFilter = () => {
    let cuisineIds = cuisine?.length
      ? cuisine?.map(item => {
          return item?.id;
        })
      : [];
    let dic = {
      cuisineArr: cuisine,
      cuisine_id: JSON.stringify(cuisineIds),
      rating: selectRating,
      distance: distance,
      max_range: distance?.length ? distance[1] : '',
      min_range: distance?.length ? distance[0] : '',
      filterApply: true,
    };
    dispatch(sendToDishReducer(HOME_PAGE_FILTER_DATA, dic));
    props.navigation.goBack();
  };
  const methodClearFilter = () => {
    let dic = {
      cuisineArr: [],
      cuisine_id: '',
      rating: 0,
      distance: [0, 100],
      max_range: '',
      min_range: '',
      filterApply: false,
    };
    dispatch(sendToDishReducer(HOME_PAGE_FILTER_DATA, dic));
    props.navigation.goBack();
  };
  const rangeValuesChangeFinish = values => {
    setDistance(values);
  };

  const sliderRender = useMemo(() => {
    return (
      <View>
        <SliderBarView
          length={ScreenWidth - 60}
          min={0}
          max={100}
          type={'location'}
          value={distance}
          isMarkersSeparated={true}
          enabledTwo={false}
          rightMarker={{}}
          // onValuesChange={value => {}}
          onChangeFinish={value => rangeValuesChangeFinish(value)}
        />
        <View style={styles.distanceTextView}>
          <View style={styles.view_dis}>
            <Text style={styles.distanceText}>
              {distance?.length ? distance[0] : 0}{' '}
              {`${distance[0] > 1 ? 'miles' : 'mile'}`}
            </Text>
          </View>
          <View style={styles.view_dis}>
            <Text style={styles.distanceText}>
              {distance?.length ? distance[1] : 100}{' '}
              {`${distance[1] > 1 ? 'miles' : 'mile'}`}
            </Text>
          </View>
        </View>
      </View>
    );
  }, [distance]);

  return (
    <View style={styles.container}>
      <View style={styles.modal_view}>
        <View style={styles.contain_view}>
          <Text style={styles.filterText}>Filter</Text>
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => {
              props.navigation.goBack();
            }}>
            <Image
              source={imagePath.cross}
              resizeMode="contain"
              style={styles.crossImg}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.line_view} />
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={{marginHorizontal: 20}}>
            <Text style={styles.commonText}>Radius of Search</Text>
            {sliderRender}
            <Text style={styles.commonText}>Cuisines</Text>
            <TouchableOpacity
              onPress={() => {
                setShowDropDown(true);
              }}
              activeOpacity={0.6}
              style={styles.view_input}>
              <Text
                numberOfLines={2}
                style={[
                  styles.text_input,
                  {
                    color: cuisine?.title
                      ? Colors.secondary.DARK_BLACK
                      : Colors.secondary.DARK_GRAY,
                  },
                ]}>
                {'Select Cuisine Preferences'}
              </Text>
              <Image
                source={imagePath.leftArrow}
                resizeMode="contain"
                style={styles.img_down}
              />
            </TouchableOpacity>
            <View style={styles.view_cuisine_row}>
              {cuisine?.length ? (
                cuisine?.map((item, i) => {
                  return (
                    <View key={i}>
                      <View style={styles.view_cuisine}>
                        <Text style={styles.text_cuisine}>{item?.title}</Text>
                      </View>
                      <TouchableOpacity
                        activeOpacity={0.6}
                        onPress={() => {
                          let tempArr = [...cuisine];
                          tempArr?.splice(i, 1);
                          setCuisine(tempArr);
                        }}
                        style={styles.view_cancel}>
                        <Image
                          source={imagePath.cross}
                          style={styles.img_delete}
                          resizeMode="contain"
                        />
                      </TouchableOpacity>
                    </View>
                  );
                })
              ) : (
                <></>
              )}
            </View>
            <Text style={[styles.commonText, {marginBottom: 20}]}>Ratings</Text>
            <RatingComponent
              initialRating={selectRating}
              onRatingChange={rating => setSelectRating(rating)}
            />
            <View style={styles.view_btn}>
              <TouchableOpacity
                activeOpacity={0.6}
                onPress={() => {
                  methodApplyFilter();
                }}
                style={styles.view_apply}>
                <Text style={styles.text_btn}>Apply</Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.6}
                onPress={() => {
                  methodClearFilter();
                }}
                style={styles.view_clear}>
                <Text style={[styles.text_btn, {color: Colors.primary.BLACK}]}>
                  Clear
                </Text>
              </TouchableOpacity>
            </View>
            <DropDown
              visible={showDropDown}
              onCancel={() => setShowDropDown(false)}
              confirm={res => {
                setShowDropDown(false);
                setCuisine(res);
              }}
              data={cuisine}
            />
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default FilterScreen;
