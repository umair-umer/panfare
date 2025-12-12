import React, {useEffect, useState} from 'react';
import {Text, View, StyleSheet, Dimensions, Image} from 'react-native';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import Colors from '../theme/colors';
import imagePath from '../theme/imagePath';
import fonts from '../theme/fonts';

const CustomSliderMarkerLeft = props => {
  return (
    <View style={styles.leftMarker}>
      <Image
        source={imagePath.ellipseImg}
        resizeMode={'contain'}
        style={styles.distance_img}
      />
      {/* <Text style={styles.number_text}>{leftValue}</Text> */}
    </View>
  );
};
const CustomSliderMarkerRight = props => {
  return (
    <View style={styles.rightMarker}>
      <Image
        source={imagePath.ellipseImg}
        resizeMode={'contain'}
        style={styles.distance_img}
      />
    </View>
  );
};

let leftValue = '';
// let RightValue = '';

const SliderBarView = props => {
  // const [rangeValue, setRangeValue] = useState([]);
  // const [valueTop, setValueTop] = useState(false)
  // const valuesChange = value => {
  //   setRangeValue(value);
  //   props.onValuesChange(value);
  // };

  // useEffect(() => {
  //   if (rangeValue[0] >= 25) {
  //     setValueTop(true)
  //   } else {
  //     setValueTop(false)
  //   }
  // }, [rangeValue])

  const textTransformerTimes = value => {
    let str = leftValue.toString();
    str.slice(0, -1);

    return value === 0
      ? props.type == 'price'
        ? '$1'
        : '0 '
      : props.type != 'price'
      ? value + ' '
      : '$' + value;
  };
  return (
    <View>
      <View style={{marginHorizontal: 61, alignSelf: 'center'}}>
        {/* <View
          style={{}}>
          {props.type == 'area' ? (

            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={[styles.lang_select_text_one]}>
                $ {rangeValue[0]}
              </Text>
              <Text style={[styles.lang_select_text_two]}>
                $ {rangeValue[1]}
              </Text>
            </View>
          ) : null}

        </View> */}
        {/* <Text style={{
          color: "#fff", alignSelf: "flex-end", left: 8, fontFamily: fonts.Poppins_Medium, bottom: valueTop ? 12 : 0
        }}>{props.miles}</Text> */}
        <MultiSlider
          customLabel={SliderCustomLabel(textTransformerTimes)}
          // pressedMarkerStyle={{backgroundColor: 'red'}}
          enableLabel={true}
          selectedStyle={{backgroundColor: Colors.secondary.DARK_BLUE}}
          unselectedStyle={{backgroundColor: '#F0F0F0'}}
          // selectedStyle={props.selectedStyle}
          // unselectedStyle={props.unselectedStyle}
          trackStyle={{borderRadius: 5, height: 6}}
          values={[props.value[0], props.value[1]]}
          sliderLength={props.length}
          touchDimensions={{height: 100, width: 100, borderRadius: 15}}
          min={props.min}
          max={props.max}
          // onValuesChange={value => {
          //   valuesChange(value);
          // }}
          onValuesChangeFinish={values => {
            props?.onChangeFinish(values);
          }}
          isMarkersSeparated={true}
          customMarkerLeft={e => {
            return <CustomSliderMarkerLeft currentValue={e.currentValue} />;
          }}
          customMarkerRight={e => {
            return <CustomSliderMarkerRight currentValue={e.currentValue} />;
          }}
          step={props.step}
          //   enabledTwo={props.enabledTwo}
        />
      </View>
    </View>
  );
};

export default SliderBarView;
const styles = StyleSheet.create({
  lang_select_text_one: {
    position: 'relative',
    top: 65,
    left: 0,
    color: 'black',
    fontSize: 14,
    marginBottom: 15,
  },
  lang_select_text_two: {
    position: 'relative',
    top: 65,
    right: 0,
    color: 'black',
    fontSize: 14,
    marginBottom: 15,
  },
  leftMarker: {
    marginTop: 4,
  },
  number_text: {
    position: 'absolute',
    alignSelf: 'center',
    top: 8,
    color: Colors.primary.WHITE,
    fontSize: fonts.SIZE_12,
    fontFamily: fonts.JosefinSans_SemiBold,
  },
  rightMarker: {
    marginTop: 4,
  },
});

function SliderCustomLabel(textTransformer) {
  return function (props) {
    const {
      oneMarkerValue,
      twoMarkerValue,
      oneMarkerLeftPosition,
      twoMarkerLeftPosition,
    } = props;

    return (
      <View>
        <LabelBase
          position={oneMarkerLeftPosition}
          value={textTransformer(oneMarkerValue)}
          valuePosition={'left'}
        />
        {twoMarkerValue ? (
          <LabelBase
            position={twoMarkerLeftPosition}
            value={textTransformer(twoMarkerValue)}
            valuePosition={'right'}
          />
        ) : null}
      </View>
    );
  };
}

function LabelBase(props) {
  const {position, value, valuePosition} = props;

  if (valuePosition == 'left') {
    leftValue = value;
  } else if (valuePosition == 'right') {
    RightValue = value;
  }

  return (
    <View
      style={[
        {
          position: 'absolute',
          justifyContent: 'center',
          top: valuePosition == 'right' ? 20 : 20,
          width: 100,
          height: width,
        },
        {
          left: position - width / 0.8,
        },
      ]}>
      <Text
        style={{
          textAlign: 'center',
          lineHeight: width,
          flex: 1,
          paddingLeft: valuePosition == 'right' ? 0 : 40,
          color: '#ffff',
          fontFamily: fonts.JosefinSans_SemiBold,
          left:
            valuePosition != 'right' && value > 10
              ? -15
              : valuePosition == 'right'
              ? -20
              : 0,
        }}>
        {/* {value}miles */}
      </Text>
    </View>
  );
}
const width = 50;
