import React, {useEffect} from 'react';
import SplashScreen from 'react-native-splash-screen';
import {setUserDataPayLoad} from '../../../appRedux/actions/userSessionAction';
import {
  setDefaultValues,
  setGlobalUserToken,
  setUserData,
  setUserType,
} from '../../../utils/helper';
import {USER_DATA_KEY} from '../../../appRedux/constants/userSessionType';
import {getData} from '../../../appRedux/apis/keyChain';
import {kUserData, kUserToken} from '../../../appRedux/apis/commonValue';
import {useDispatch} from 'react-redux';
const Splash = props => {
  const dispatch = useDispatch();
  useEffect(() => {
    setDefaultValues(props.navigation);
    
    // Safety timeout to ensure splash screen is hidden even if something goes wrong
    const safetyTimeout = setTimeout(() => {
      try {
        SplashScreen.hide();
      } catch (error) {
        console.error('Error hiding splash screen:', error);
      }
    }, 5000); // Hide after 5 seconds maximum

    const initializeApp = async () => {
      try {
        let token = await getData(kUserToken);
        // console.log('token-------------', token);
        let userData = await getData(kUserData);
        // console.log("userData===>>",userData)

        // data save part ----**---
        if (token) {
          setGlobalUserToken(token);
          setUserData(userData);
          dispatch(setUserDataPayLoad(USER_DATA_KEY, userData));
        }

        // navigation part ---***--
        try {
          if (token && userData?.name && userData?.chefaddress != null) {
            props.navigation.reset({
              index: 0,
              routes: [{name: 'BottomTab'}],
            });
          } else if (token && userData?.name && userData?.chefaddress == null) {
            props.navigation.reset({
              index: 0,
              routes: [{name: 'AddAddress'}],
            });
          } else if (token && !userData?.name) {
            props.navigation.reset({
              index: 0,
              routes: [{name: 'CreateProfile'}],
            });
          } else {
            props.navigation.reset({
              index: 0,
              routes: [{name: 'Login'}],
            });
          }
        } catch (navError) {
          console.error('Navigation error:', navError);
          // Fallback to Login screen if navigation fails
          try {
            props.navigation.reset({
              index: 0,
              routes: [{name: 'Login'}],
            });
          } catch (fallbackError) {
            console.error('Fallback navigation error:', fallbackError);
          }
        }

        // Hide splash screen after navigation
        setTimeout(() => {
          try {
            clearTimeout(safetyTimeout);
            SplashScreen.hide();
          } catch (error) {
            console.error('Error hiding splash screen:', error);
          }
        }, 500);
      } catch (error) {
        console.error('Error initializing app:', error);
        // On error, navigate to Login screen
        try {
          props.navigation.reset({
            index: 0,
            routes: [{name: 'Login'}],
          });
        } catch (navError) {
          console.error('Navigation error in catch:', navError);
        }
        // Hide splash screen even on error
        setTimeout(() => {
          try {
            clearTimeout(safetyTimeout);
            SplashScreen.hide();
          } catch (hideError) {
            console.error('Error hiding splash screen:', hideError);
          }
        }, 500);
      }
    };

    // Start initialization after a short delay
    setTimeout(() => {
      initializeApp();
    }, 1000);

    // Cleanup function
    return () => {
      clearTimeout(safetyTimeout);
    };
  }, []);
  return <></>;
};
export default Splash;
