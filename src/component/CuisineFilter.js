import React from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';
import Colors from '../theme/colors';
import fonts from '../theme/fonts';

const CuisineFilter = ({cuisineArr, select, setSelect}) => {
  return (
    <View style={styles.headerContainer}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={{marginHorizontal: 15, flexDirection: 'row'}}>
          {cuisineArr?.length ? (
            cuisineArr.map((item, i) => {
              return (
                <TouchableOpacity
                  key={i}
                  activeOpacity={0.6}
                  onPress={() => {
                    setSelect(item?.id);
                  }}
                  style={[
                    styles.mapButton,
                    {
                      backgroundColor:
                        select == item?.id
                          ? Colors.primary.APP_COLOR
                          : Colors.primary.WHITE,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.titleText,
                      {
                        color:
                          select == item?.id
                            ? Colors.primary.WHITE
                            : Colors.secondary.DARK_BLACK,
                      },
                    ]}>
                    {item?.title}
                  </Text>
                </TouchableOpacity>
              );
            })
          ) : (
            <></>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: Colors.primary.WHITE,
    paddingVertical: 10,
  },
  mapButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: Colors.secondary.DARK_GRAY,
  },
  titleText: {
    fontSize: fonts.SIZE_14,
    fontFamily: fonts.Montserrat_Medium,
    color: Colors.secondary.DARK_BLACK,
  },
});

export default CuisineFilter;
