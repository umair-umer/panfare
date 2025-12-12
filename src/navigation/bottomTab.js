import React from 'react';
import {
  View,
  Text,
  Image,
  Dimensions,
  StyleSheet,
  Platform,
} from 'react-native';
import {createStackNavigator} from '@react-navigation/stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import imagePath from '../theme/imagePath';
import Colors from '../theme/colors';
import fonts from '../theme/fonts';
import Home from '../screen/appScreen/home';
import Orders from '../screen/appScreen/orders';
import Profile from '../screen/appScreen/profile';
import Menu from '../screen/appScreen/menu';

const Tabs = createBottomTabNavigator();
const Stack = createStackNavigator();

const DeviceW = Dimensions.get('screen').width;

const RenderTabIcons = props => {
  const {icon, activeIcon, isFocused, name} = props;

  return (
    <View
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        width: DeviceW / 4,
        height: 80,
        paddingVertical: 15,
        backgroundColor: Colors.secondary.DARK_BLACK,
        borderTopLeftRadius: name == 'Home' ? 16 : 0,
        borderBottomLeftRadius: name == 'Home' ? 16 : 0,
        borderTopRightRadius: name == 'Profile' ? 16 : 0,
        borderBottomRightRadius: name == 'Profile' ? 16 : 0,
        marginTop: 5,
      }}>
      {isFocused ? <View style={styles.view_bar} /> : <></>}
      <Image
        source={isFocused ? activeIcon : icon}
        style={styles.img_act}
        resizeMode="contain"
      />

      <Text
        numberOfLines={2}
        style={{
          fontSize: fonts.SIZE_11,
          fontFamily: fonts.Montserrat_Medium,
          marginTop: 10,
          color: isFocused ? Colors.primary.WHITE : Colors.secondary.SILVER,
          textAlign: 'center',
        }}>
        {name}
      </Text>
    </View>
  );
};
function HomeStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="HomeTab"
        component={Home}
        options={{
          headerShown: false,
          headerTitleAlign: 'center',
          headerTransparent: true,
        }}
      />
    </Stack.Navigator>
  );
}

function OrdersStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="OrdersTab"
        component={Orders}
        options={{
          headerShown: true,
          headerTitleAlign: 'center',
        }}
      />
    </Stack.Navigator>
  );
}
function MenuStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MenuTab"
        component={Menu}
        options={{
          headerShown: true,
          headerTitleAlign: 'center',
        }}
      />
    </Stack.Navigator>
  );
}

function ProfileStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ProfileTab"
        component={Profile}
        options={{headerShown: true}}
      />
    </Stack.Navigator>
  );
}
const BottomTab = () => {
  return (
    <Tabs.Navigator
      screenOptions={{
        tabBarHideOnKeyboard: true,
        headerShown: false,
        headerBackVisible: false,
        headerBackTitleVisible: false,
        headerTitleAlign: 'center',
        tabBarStyle: {
          // position: 'absolute',
          backgroundColor: 'transparent',
          paddingHorizontal: 10,
          height: Platform?.OS == 'ios' ? 110 : 87,
          backgroundColor: '#fff',
        },
      }}
      initialRouteName={'Home'}>
      <Tabs.Screen
        name={'Home'}
        component={HomeStackNavigator}
        options={{
          tabBarLabel: '',
          keyboardHidesTabBar: true,
          tabBarIcon: ({focused}) => {
            return (
              <RenderTabIcons
                icon={imagePath.home}
                activeIcon={imagePath.homeActive}
                name={'Home'}
                isFocused={focused}
              />
            );
          },
        }}
        screenOptions={{headerShown: false}}
      />
      <Tabs.Screen
        name="Orders"
        component={OrdersStackNavigator}
        options={{
          tabBarLabel: '',
          tabBarIcon: ({focused}) => {
            return (
              <RenderTabIcons
                icon={imagePath.orders}
                activeIcon={imagePath.orderActive}
                name={'Orders'}
                isFocused={focused}
              />
            );
          },
        }}
        screenOptions={{headerShown: false}}
      />
      <Tabs.Screen
        name="Menu"
        component={MenuStackNavigator}
        options={{
          tabBarLabel: '',
          tabBarIcon: ({focused}) => {
            return (
              <RenderTabIcons
                icon={imagePath.menu}
                activeIcon={imagePath.menuActive}
                name={'Menu'}
                isFocused={focused}
              />
            );
          },
        }}
        screenOptions={{headerShown: false}}
      />

      <Tabs.Screen
        name="Profile"
        component={ProfileStackNavigator}
        options={{
          tabBarLabel: '',
          tabBarIcon: ({focused}) => {
            return (
              <RenderTabIcons
                icon={imagePath.profileTab}
                activeIcon={imagePath.profileActive}
                name={'Profile'}
                isFocused={focused}
              />
            );
          },
        }}
        screenOptions={{headerShown: false}}
      />
    </Tabs.Navigator>
  );
};
export default BottomTab;
const styles = StyleSheet.create({
  img_act: {
    height: 24,
    width: 24,
  },
  view_bar: {
    height: 5,
    width: 30,
    backgroundColor: Colors.secondary.DARK_BLUE,
    position: 'absolute',
    top: 0,
    borderRadius: 10,
  },
});
