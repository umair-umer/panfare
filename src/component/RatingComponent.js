import React, {useEffect, useState} from 'react';
import {View, TouchableOpacity, Image, StyleSheet} from 'react-native';
import imagePath from '../theme/imagePath';

const RatingComponent = ({
  initialRating = 0,
  onRatingChange,
  width,
  height,
  marginRight,
  marginHorizontal,
}) => {
  const [selectedRating, setSelectedRating] = useState(initialRating);
  const starCount = 5;
  useEffect(() => {
    setSelectedRating(initialRating);
  }, [initialRating]);
  const handleStarPress = rating => {
    setSelectedRating(rating);
    if (onRatingChange) {
      onRatingChange(rating);
    }
  };

  const renderStars = () => {
    let stars = [];
    for (let i = 1; i <= starCount; i++) {
      stars.push(
        <TouchableOpacity
          key={i}
          activeOpacity={0.6}
          onPress={() => handleStarPress(i)}
          style={[
            styles.starContainer,
            {
              marginRight: marginRight ? marginRight : 11,
              marginHorizontal: marginHorizontal ? marginHorizontal : 0,
            },
          ]}>
          <Image
            source={
              selectedRating >= i ? imagePath.starImg : imagePath.starUnActive
            }
            resizeMode="contain"
            style={{
              width: width ? width : 30,
              height: height ? height : 30,
            }}
          />
        </TouchableOpacity>,
      );
    }
    return stars;
  };

  return <View style={styles.starRow}>{renderStars()}</View>;
};

const styles = StyleSheet.create({
  starRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starContainer: {
    // marginRight: 11,
    justifyContent: 'center',
  },
});

export default RatingComponent;
