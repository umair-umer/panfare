import {View, Text, Image} from 'react-native';
import React, {useEffect} from 'react';
import styles from './styles';
import imagePath from '../../../theme/imagePath';
import AppButton from '../../../component/commonButton';
let timeOut = null;
const Welcome = props => {
  useEffect(() => {
    timeOut = setTimeout(() => {
      if (props?.route?.params?.whereFrom == 'home') {
        props.navigation.popToTop();
      } else {
        props.navigation.reset({
          index: 0,
          routes: [{name: 'BottomTab'}],
        });
      }
    }, 6000);
  }, []);
  return (
    <View style={styles.container}>
      <View style={styles.imageView}>
        <Image
          source={imagePath.selectIcon}
          resizeMode="contain"
          style={styles.rightImg}
        />
        <Text style={styles.congText}>Congratulations</Text>
        <Text style={styles.chefText}>
          Your chef's request has been {'\n'}successfully sent
        </Text>
      </View>
      <View style={{}}>
        <Text style={styles.chefText}>
          Your request is currently {'\n'}under review
        </Text>

        <AppButton
          title="Go to Home"
          width={'45%'}
          marginBottom={36}
          onPress={() => {
            if (timeOut) {
              clearTimeout(timeOut);
            }
            if (props?.route?.params?.whereFrom == 'home') {
              props.navigation.popToTop();
            } else {
              props.navigation.reset({
                index: 0,
                routes: [{name: 'BottomTab'}],
              });
            }
          }}
        />
      </View>
    </View>
  );
};

export default Welcome;
