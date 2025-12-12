import {View, Text, Image, TouchableOpacity, ScrollView} from 'react-native';
import React, {useEffect} from 'react';
import AppHeader from '../../../navigation/appHeader';
import styles from './styles';
import imagePath from '../../../theme/imagePath';
import AppButton from '../../../component/commonButton';

const WantChef = props => {
  const {whereFrom} = props?.route?.params ? props?.route?.params : false;
  useEffect(() => {
    AppHeader({
      ...props,
      leftIcon: whereFrom == 'home' ? true : false,
      leftImage: imagePath.backIcon,
      leftClick: () => {
        props.navigation.goBack();
      },
      headerTitle: true,
      Title: 'Become a Chef',
    });
  }, []);
  return (
    <View style={styles.container}>
      <ScrollView>
        <Image
          source={imagePath.chefIcon}
          resizeMode="contain"
          style={styles.chefImg}
        />
        <Text style={styles.loremText}>{global?.userData?.chef_policy}</Text>
      </ScrollView>
      <AppButton
        title="I want to be a chef"
        onPress={() => {
          props.navigation.navigate('BecomeChef', {WhereFrom: whereFrom});
        }}
      />
      {whereFrom == 'home' ? (
        <View style={{height: 30}} />
      ) : (
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => {
            props.navigation.reset({
              index: 0,
              routes: [{name: 'BottomTab'}],
            });
          }}
          style={styles.skipButton}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default WantChef;
