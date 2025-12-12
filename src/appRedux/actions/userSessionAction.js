import {get, post} from '../apis/apiHelper';
import {loadingButton, loadingShow} from './loadingAction';
import {showToastMessage} from '../../utils/Toast';
import {
  JSON_HEADER,
  kRememberData,
  kSorryError,
  kUserData,
  kUserToken,
  MULTI_PART_HEADER,
} from '../apis/commonValue';
import {
  CHECK_USER,
  GET_PROFILE,
  REGISTER,
  VERIFY_OTP,
  FORGOT_PASSWORD,
  RESEND_OTP,
  RESET_PASSWORD,
  LOGIN,
  LOGOUT,
  CHANGE_PASSWORD,
  DELETE_ACCOUNT,
  SETUP_PROFILE,
  NOTIFICATION_SETTING,
  EDIT_PROFILE,
  ADDRESS_API,
  CHEF_REQUEST_API,
  UPDATE_CHEF_STATUS,
  CREATE_CONNECT,
  NOTIFICATION_COUNT,
} from '../apis/endpoints';
import {logout, showErrorMessage} from '../../utils/helper';
import {setData} from '../apis/keyChain';
import {
  CUISINE_LIST_DATA,
  UNREAD_NOTIFICATION_COUNT,
  USER_DATA_KEY,
} from '../constants/userSessionType';
import * as Helper from '../../utils/helper';
import {sendToDishReducer} from './dishSessionAction';
import {
  CART_COUNT_TYPE,
  HOME_PAGE_FILTER_DATA,
} from '../constants/dishSessionType';

export const saveUserData = (dispatch, response) => {
  setData(kUserData, response?.data);
  Helper.setUserData(response?.data);
  if (response?.token) {
    global.userToken = response?.token;
    setData(kUserToken, response?.token);
    Helper.setGlobalUserToken(response?.token);
  }
  dispatch(setUserDataPayLoad(USER_DATA_KEY, response?.data));
};

export const sendToUserReducer = (type, payload) => {
  return {
    type,
    payload,
  };
};

export const setUserDataPayLoad = (type, response) => {
  return {
    type: type,
    payload: response,
  };
};

// Check user Request Api
export function checkUserApi(request, navigation) {
  // console.log('request======>>>',request);
  return async dispatch => {
    dispatch(loadingButton(true));
    try {
      const response = await post({
        url: CHECK_USER,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      // console.log('response===checkUserApi=======', response);
      if (response && response.status) {
        showToastMessage(response.message, 'success');
        navigation.navigate('OtpVerification', {
          signUpReq: request,
          signUp: true,
        });
        dispatch(loadingButton(false));
      } else {
        showToastMessage(response.message);
        dispatch(loadingButton(false));
      }
    } catch (error) {
      dispatch(loadingButton(false));
      showErrorMessage(kSorryError);
    }
  };
}

// sign up user Request Api
export function registerApi(request, navigation) {
  return async dispatch => {
    dispatch(loadingButton(true));
    try {
      const response = await post({
        url: REGISTER,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });

      if (response && response.status) {
        showToastMessage(response.message, 'success');
        saveUserData(dispatch, response);
        navigation.reset({
          index: 1,
          routes: [{name: 'CreateProfile'}],
        });
        dispatch(loadingButton(false));
      } else {
        dispatch(loadingButton(false));
        showToastMessage(response.message);
      }
    } catch (error) {
      dispatch(loadingButton(false));
      showErrorMessage(kSorryError);
    }
  };
}

// resetPasswordApi Request Api
export function resetPasswordApi(request, navigation) {
  return async dispatch => {
    dispatch(loadingButton(true));
    try {
      const response = await post({
        url: RESET_PASSWORD,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      if (response && response.status) {
        showToastMessage(response.message, 'success');
        navigation.navigate('Login');
        dispatch(loadingButton(false));
      } else {
        showToastMessage(response.message);
        dispatch(loadingButton(false));
      }
    } catch (error) {
      dispatch(loadingButton(false));
      showErrorMessage(kSorryError);
    }
  };
}
// changePasswordApi Request Api
export function changePasswordApi(request, navigation) {
  return async dispatch => {
    dispatch(loadingButton(true));
    try {
      const response = await post({
        url: CHANGE_PASSWORD,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      if (response && response.status) {
        showToastMessage(response.message, 'success');
        navigation.goBack();
        dispatch(loadingButton(false));
      } else {
        showToastMessage(response.message);
        dispatch(loadingButton(false));
      }
    } catch (error) {
      dispatch(loadingButton(false));
      showErrorMessage(kSorryError);
    }
  };
}
// logOut user Request Api
export function logOutApi(request) {
  return async dispatch => {
    try {
      const response = await post({
        url: LOGOUT,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      dispatch(loadingButton(false));
      if (response && response.status) {
        showToastMessage(response.message, 'success');
        setTimeout(() => {
          dispatch(sendToDishReducer(HOME_PAGE_FILTER_DATA, null));
          dispatch(sendToUserReducer(UNREAD_NOTIFICATION_COUNT, 0));
          dispatch(setUserDataPayLoad(USER_DATA_KEY, null));
        }, 2000);
        logout();
        return Promise.resolve(response);
      } else {
        showToastMessage(response.message);
        return Promise.resolve(false);
      }
    } catch (error) {
      showErrorMessage(kSorryError);
      return Promise.resolve(false);
    }
  };
}
// resendOtpApi Request Api
export function resendOtpApi(request, navigation) {
  return async dispatch => {
    // dispatch(loadingButton(true));
    try {
      const response = await post({
        url: RESEND_OTP,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      // dispatch(loadingButton(false));
      if (response && response.status) {
        showToastMessage(response.message, 'success');
        dispatch(loadingButton(false));
        return Promise.resolve(response);
      } else {
        showToastMessage(response.message);
        dispatch(loadingButton(false));
        return Promise.resolve(false);
      }
    } catch (error) {
      dispatch(loadingButton(false));
      showErrorMessage(kSorryError);
      return Promise.resolve(false);
    }
  };
}
// edit user Request Api
export function editProfileApi(request, navigation) {
  return async dispatch => {
    dispatch(loadingShow(true));
    try {
      const response = await post({
        url: SETUP_PROFILE,
        data: request,
        header: MULTI_PART_HEADER,
      });
      dispatch(loadingShow(false));
      if (response && response.status && response?.data) {
        showToastMessage(response.message, 'success');
        saveUserData(dispatch, response);
        navigation.goBack();
      } else {
        showToastMessage(response.message);
        dispatch(loadingShow(false));
      }
    } catch (error) {
      dispatch(loadingShow(false));
      showErrorMessage(kSorryError);
    }
  };
}
export function deleteAccountApi(request) {
  return async dispatch => {
    dispatch(loadingButton(true));
    try {
      const response = await post({
        url: DELETE_ACCOUNT,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      if (response && response.status) {
        showToastMessage(response.message, 'success');
        dispatch(sendToUserReducer(UNREAD_NOTIFICATION_COUNT, 0));
        dispatch(setUserDataPayLoad(USER_DATA_KEY, null));
        dispatch(sendToDishReducer(HOME_PAGE_FILTER_DATA, null));
        dispatch(loadingButton(false));
        logout();
      } else {
        showToastMessage(response.message);
        dispatch(loadingButton(false));
      }
    } catch (error) {
      dispatch(loadingButton(false));
      showErrorMessage(kSorryError);
    }
  };
}

// create user Request Api
export function createUserApi(request, navigation, type = 'create') {
  return async dispatch => {
    dispatch(loadingButton(true));
    try {
      const response = await post({
        url: EDIT_PROFILE,
        data: request,
        header: MULTI_PART_HEADER,
      });
      // console.log('response======>>>',response);
      if (response && response.status) {
        showToastMessage(response.message, 'success');
        saveUserData(dispatch, response);
        if (type == 'create') {
          navigation.reset({
            index: 1,
            routes: [{name: 'AddAddress'}],
          });
        } else {
          navigation.goBack();
        }
        dispatch(loadingButton(false));
      } else {
        dispatch(loadingButton(false));
        showToastMessage(response.message);
      }
    } catch (error) {
      dispatch(loadingButton(false));
      showErrorMessage(kSorryError);
    }
  };
}

// Login user Request Api
export function loginUserApi(request, navigation, remember) {
  return async dispatch => {
    dispatch(loadingButton(true));
    try {
      const response = await post({
        url: LOGIN,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });

      if (response && response.status && response?.data) {
        saveUserData(dispatch, response);
        if (remember) {
          setData(kRememberData, {
            ...request,
            phone_number: request.phone_number,
            country_code: response?.data.country_code,
            password: request.password,
          });
        } else {
          setData(kRememberData, null);
        }

        // if (response?.data?.name) {
        //   navigation.reset({
        //     index: 1,
        //     routes: [{name: 'BottomTab'}],
        //   });
        // } else {
        //   navigation.reset({
        //     index: 0,
        //     routes: [{name: 'CreateProfile'}],
        //   });
        // }
        if (response?.data?.name && response?.data?.chefaddress != null) {
          navigation.reset({
            index: 0,
            routes: [{name: 'BottomTab'}],
          });
        } else if (
          response?.data?.name &&
          response?.data?.chefaddress == null
        ) {
          navigation.reset({
            index: 0,
            routes: [{name: 'AddAddress'}],
          });
        } else if (!response?.data?.name) {
          navigation.reset({
            index: 0,
            routes: [{name: 'CreateProfile'}],
          });
        }
        dispatch(loadingButton(false));
      } else {
        showToastMessage(response.message);
        dispatch(loadingButton(false));
      }
    } catch (error) {
      dispatch(loadingButton(false));
      showErrorMessage(kSorryError);
    }
  };
}
// forgot password Request Api
export function forgotPasswordApi(request, navigation) {
  return async dispatch => {
    dispatch(loadingButton(true));
    try {
      const response = await post({
        url: FORGOT_PASSWORD,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      if (response && response.status) {
        showToastMessage(response.message, 'success');
        navigation.navigate('OtpVerification', {
          forgotUser: {...request, otp: response?.data?.otp},
        });
        dispatch(loadingButton(false));
      } else {
        showToastMessage(response.message);
        dispatch(loadingButton(false));
      }
    } catch (error) {
      dispatch(loadingButton(false));
      showErrorMessage(kSorryError);
    }
  };
}
// verify-otp  Request Api
export function verifyOtpApi(request, navigation) {
  return async dispatch => {
    dispatch(loadingButton(true));
    try {
      const response = await post({
        url: VERIFY_OTP,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      if (response && response.status) {
        showToastMessage(response.message, 'success');
        navigation.navigate('ResetPassword', {forgotUser: request});
        dispatch(loadingButton(false));
      } else {
        showToastMessage(response.message);
        dispatch(loadingButton(false));
      }
    } catch (error) {
      dispatch(loadingButton(false));
      showErrorMessage(kSorryError);
    }
  };
}

// get user data Request Api

export function getProfileApi() {
  return async dispatch => {
    try {
      const response = await post({
        url: GET_PROFILE,
        header: JSON_HEADER,
      });
      // console.log('response==getProfileApi=======', response);
      if (response && response.status && response?.data) {
        saveUserData(dispatch, response);
        dispatch(
          sendToDishReducer(CART_COUNT_TYPE, response?.data?.cart_count),
        );
      } else {
        showToastMessage(response.message);
      }
    } catch (error) {
      showToastMessage(kSorryError);
    }
  };
}

export function updateNotificationSettingApi(request) {
  return async dispatch => {
    try {
      const response = await post({
        url: NOTIFICATION_SETTING,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });

      if (response && response.status && response?.data) {
        saveUserData(dispatch, response);
        // showToastMessage(response.message,'success');
        return Promise.resolve(response);
      } else {
        showToastMessage(response.message);
        return Promise.resolve(false);
      }
    } catch (error) {
      showToastMessage(kSorryError);
      return Promise.resolve(false);
    }
  };
}
export function updateChefStatusApi(request) {
  return async dispatch => {
    try {
      const response = await post({
        url: UPDATE_CHEF_STATUS,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      // console.log('response====statuschef', response);
      if (response && response.status && response?.data) {
        saveUserData(dispatch, response);
        // showToastMessage(response.message,'success');
        return Promise.resolve(response);
      } else {
        showToastMessage(response.message);
        return Promise.resolve(false);
      }
    } catch (error) {
      showToastMessage(kSorryError);
      return Promise.resolve(false);
    }
  };
}
// get user address Request Api

export function addUserAddressApi(request) {
  return async dispatch => {
    try {
      const response = await post({
        url: ADDRESS_API?.add_address,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      if (response && response.status && response?.data) {
        saveUserData(dispatch, response);
        return Promise.resolve(response);
      } else {
        showToastMessage(response.message);
        return Promise.resolve(false);
      }
    } catch (error) {
      showToastMessage(kSorryError);
      return Promise.resolve(false);
    }
  };
}
export function editUserAddressApi(request) {
  return async dispatch => {
    try {
      const response = await post({
        url: ADDRESS_API?.edit_address,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      // console.log('response----editaddress---------',response);
      if (response && response.status && response?.data) {
        saveUserData(dispatch, response);
        return Promise.resolve(response);
      } else {
        showToastMessage(response.message);
        return Promise.resolve(false);
      }
    } catch (error) {
      showToastMessage(kSorryError);
      return Promise.resolve(false);
    }
  };
}
export function getUserAddressListApi(request) {
  return async dispatch => {
    dispatch(loadingShow(true));
    try {
      const response = await post({
        url: ADDRESS_API?.address_list,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      // console.log('response=====', response);
      dispatch(loadingShow(false));
      if (response && response.status && response?.data) {
        return Promise.resolve(response);
      } else {
        showToastMessage(response.message);
        return Promise.resolve(false);
      }
    } catch (error) {
      dispatch(loadingShow(false));
      showToastMessage(kSorryError);
      return Promise.resolve(false);
    }
  };
}
export function makeDefaultAddressApi(request) {
  return async dispatch => {
    try {
      const response = await post({
        url: ADDRESS_API?.default_address,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      if (response && response.status) {
        saveUserData(dispatch, response);
        return Promise.resolve(response);
      } else {
        showToastMessage(response.message);
        return Promise.resolve(false);
      }
    } catch (error) {
      showToastMessage(kSorryError);
      return Promise.resolve(false);
    }
  };
}
export function deleteAddressApi(request) {
  return async dispatch => {
    try {
      const response = await post({
        url: ADDRESS_API?.delete_address,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      // console.log('response==============', response);
      if (response && response.status) {
        return Promise.resolve(response);
      } else {
        showToastMessage(response.message);
        return Promise.resolve(false);
      }
    } catch (error) {
      showToastMessage(kSorryError);
      return Promise.resolve(false);
    }
  };
}
export function getCuisineListApi(request) {
  return async dispatch => {
    try {
      const response = await post({
        url: CHEF_REQUEST_API?.cuisine_list,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      if (response && response.status) {
        if (response?.data) {
          dispatch(sendToUserReducer(CUISINE_LIST_DATA, response?.data));
        }
      } else {
        showToastMessage(response.message);
      }
    } catch (error) {
      showToastMessage(kSorryError);
    }
  };
}
export function createChefApi(request, navigation, type) {
  return async dispatch => {
    dispatch(loadingButton(true));
    try {
      const response = await post({
        url: CHEF_REQUEST_API?.chef_request,
        data: request,
        header: MULTI_PART_HEADER,
      });
      dispatch(loadingButton(false));
      if (response && response.status) {
        showToastMessage(response?.message, 'success');
        saveUserData(dispatch, response);
        navigation.navigate('Welcome', {whereFrom: type});
        // navigation.reset({
        //   index: 0,
        //   routes: [{name: 'Welcome'}],
        // });
      } else {
        showToastMessage(response?.message);
      }
    } catch (error) {
      showToastMessage(kSorryError);
      dispatch(loadingButton(false));
    }
  };
}
export function stripeAccountSetupAction(request) {
  return async dispatch => {
    dispatch(loadingShow(true));
    try {
      const response = await post({
        url: CREATE_CONNECT,
        data: request,
        header: MULTI_PART_HEADER,
      });
      dispatch(loadingShow(false));
      if (response && response.status) {
        return Promise.resolve(response);
      } else {
        showToastMessage(response?.message);
        return Promise.resolve(false);
      }
    } catch (error) {
      showToastMessage(kSorryError);
      dispatch(loadingShow(false));
      return Promise.resolve(false);
    }
  };
}
export function unreadNotificationCountReq(request) {
  return async dispatch => {
    try {
      const response = await post({
        url: NOTIFICATION_COUNT,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      // console.log('response===unread_count==>>>>', response);
      if (response && response.status) {
        dispatch(sendToUserReducer(UNREAD_NOTIFICATION_COUNT, response?.data));
      } else {
        dispatch(sendToUserReducer(UNREAD_NOTIFICATION_COUNT, 0));
      }
    } catch (error) {
      showToastMessage(kSorryError);
    }
  };
}
