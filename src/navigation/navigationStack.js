import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator, TransitionPresets} from '@react-navigation/stack';
import Splash from '../screen/appScreen/splash';
import ImageController from '../permissions/imageController';
import ForgotPassword from '../screen/authScreen/forgotPassword';
import Login from '../screen/authScreen/login';
import SignUp from '../screen/authScreen/signUp';
import OtpVerification from '../screen/authScreen/otpVerification';
import DeleteAccount from '../screen/authScreen/deleteAccount';
import ResetPassword from '../screen/authScreen/resetPassword';
import CreateProfile from '../screen/authScreen/createProfile';
import ChangePassword from '../screen/authScreen/changePassword';
import EditProfile from '../screen/authScreen/editProfile';
import AboutUs from '../screen/appScreen/aboutUs';
import BottomTab from './bottomTab';
import ProductDetails from '../screen/appScreen/productDetails';
import WantChef from '../screen/appScreen/wantChef';
import BecomeChef from '../screen/appScreen/becomeChef';
import Welcome from '../screen/appScreen/welcome';
import AddDish from '../screen/appScreen/addDish';
import AddAddress from '../screen/appScreen/addAddress';
import FilterScreen from '../screen/appScreen/filterScreen';
import Schedule from '../screen/appScreen/schedule';
import Reviews from '../screen/appScreen/reviews';
import SearchCustomerDish from '../screen/appScreen/searchCustomerDish';
import Checkout from '../screen/appScreen/checkout';
import OrderDetails from '../screen/appScreen/orderDetails';
import OrderSchedule from '../screen/appScreen/orderSchedule';
import CancellationPolicy from '../screen/appScreen/cancellationPolicy';
import MyWallet from '../screen/appScreen/myWallet';
import Notification from '../screen/appScreen/notification';
import ReviewModalScreen from '../screen/appScreen/reviewModalScreen';
import MapScreen from '../screen/appScreen/mapScreen';
import UnAvailableSchedule from '../screen/appScreen/unAvailableSchedule';

const options = {
  // gestureEnabled: false,
  ...TransitionPresets.SlideFromRightIOS,
};
const Stack = createStackNavigator();
function Routes() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerBackVisible: false,
          headerBackTitleVisible: false,
          headerTitleAlign: 'center',
        }}
        initialRouteName="Splash">
        <Stack.Screen
          name="Splash"
          component={Splash}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="BottomTab"
          component={BottomTab}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Login"
          component={Login}
          options={{headerShown: false, headerTransparent: true, ...options}}
        />
        <Stack.Screen
          name="SignUp"
          component={SignUp}
          options={{headerShown: false, headerTransparent: true, ...options}}
        />
        <Stack.Screen
          name="OtpVerification"
          component={OtpVerification}
          options={{headerShown: true, headerTransparent: true, ...options}}
        />
        <Stack.Screen
          name="ForgotPassword"
          component={ForgotPassword}
          options={{headerShown: true, headerTransparent: true, ...options}}
        />
        <Stack.Screen
          name="ResetPassword"
          component={ResetPassword}
          options={{headerShown: true, headerTransparent: true, ...options}}
        />
        <Stack.Screen
          name="CreateProfile"
          component={CreateProfile}
          options={{headerShown: true, ...options}}
        />
        <Stack.Screen
          name="AboutUs"
          component={AboutUs}
          options={{headerShown: true, headerTransparent: true, ...options}}
        />
        <Stack.Screen
          name="ChangePassword"
          component={ChangePassword}
          options={{headerShown: true, ...options}}
        />

        <Stack.Screen
          name="EditProfile"
          component={EditProfile}
          options={{headerShown: true, ...options}}
        />

        <Stack.Screen
          name="DeleteAccount"
          component={DeleteAccount}
          options={{headerShown: true, ...options}}
        />
        <Stack.Screen
          name="ProductDetails"
          component={ProductDetails}
          options={{headerShown: true, headerTransparent: true, ...options}}
        />
        <Stack.Screen
          name="AddDish"
          component={AddDish}
          options={{headerShown: true, ...options}}
        />

        <Stack.Screen
          name="WantChef"
          component={WantChef}
          options={{headerShown: true, ...options}}
        />
        <Stack.Screen
          name="BecomeChef"
          component={BecomeChef}
          options={{headerShown: true, ...options}}
        />
        <Stack.Screen
          name="Welcome"
          component={Welcome}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="AddAddress"
          component={AddAddress}
          options={{headerShown: true, ...options}}
        />
        <Stack.Screen
          name="SearchCustomerDish"
          component={SearchCustomerDish}
          options={{headerShown: false, ...options}}
        />
        <Stack.Screen
          name="Schedule"
          component={Schedule}
          options={{headerShown: true, ...options}}
        />
        <Stack.Screen
          name="Reviews"
          component={Reviews}
          options={{headerShown: true, ...options}}
        />
        <Stack.Screen
          name="Checkout"
          component={Checkout}
          options={{headerShown: true, ...options}}
        />
        <Stack.Screen
          name="OrderSchedule"
          component={OrderSchedule}
          options={{headerShown: true, ...options}}
        />
        <Stack.Screen
          name="OrderDetails"
          component={OrderDetails}
          options={{headerShown: false, ...options}}
        />
        <Stack.Screen
          name="CancellationPolicy"
          component={CancellationPolicy}
          options={{headerShown: true, ...options}}
        />
        <Stack.Screen
          name="MyWallet"
          component={MyWallet}
          options={{headerShown: true, ...options}}
        />
        <Stack.Screen
          name="Notification"
          component={Notification}
          options={{headerShown: true, ...options}}
        />
        <Stack.Screen
          name="MapScreen"
          component={MapScreen}
          options={{headerShown: false, ...options}}
        />
        <Stack.Screen
          name="UnAvailableSchedule"
          component={UnAvailableSchedule}
          options={{headerShown: true, ...options}}
        />
        <Stack.Group screenOptions={{presentation: 'modal'}}>
          <Stack.Screen
            name="ImageController"
            component={ImageController}
            options={{headerShown: false, presentation: 'transparentModal'}}
          />
          <Stack.Screen
            name="FilterScreen"
            component={FilterScreen}
            options={{headerShown: false, presentation: 'transparentModal'}}
          />
          <Stack.Screen
            name="ReviewModalScreen"
            component={ReviewModalScreen}
            options={{headerShown: false, presentation: 'transparentModal'}}
          />
        </Stack.Group>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default Routes;
