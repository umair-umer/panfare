import {get, post} from '../apis/apiHelper';
import {loadingButton, loadingShow} from './loadingAction';
import {showToastMessage} from '../../utils/Toast';
import {JSON_HEADER, MULTI_PART_HEADER, kSorryError} from '../apis/commonValue';
import {HOME_PAGE_API} from '../apis/endpoints';
import {showErrorMessage} from '../../utils/helper';
import {
  CART_COUNT_TYPE,
  CHEF_ID_CART_COUNT_TYPE,
  CHEF_SELECTED_CUISINE_LIST,
  CLEAR_ALL_DISH_LIST,
  MY_DISH_LIST_KEY,
  PULL_TO_REFRESH_MY_DISH,
} from '../constants/dishSessionType';

export const sendToDishReducer = (type, payload) => {
  return {
    type,
    payload,
  };
};

export function addDishApi(request, type) {
  return async dispatch => {
    dispatch(loadingButton(true));
    try {
      const response = await post({
        url: type == 'Edit' ? HOME_PAGE_API.edit_dish : HOME_PAGE_API.add_dish,
        data: request,
        header: MULTI_PART_HEADER,
      });
      if (response && response.status) {
        showToastMessage(response.message, 'success');
        dispatch(loadingButton(false));
        return Promise.resolve(response);
      } else {
        dispatch(loadingButton(false));
        showToastMessage(response.message);
        return Promise.resolve(false);
      }
    } catch (error) {
      dispatch(loadingButton(false));
      showErrorMessage(kSorryError);
      return Promise.resolve(false);
    }
  };
}
export function getDishListApi(request) {
  return async dispatch => {
    try {
      const response = await post({
        url: HOME_PAGE_API.dish_list,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      if (response && response.status) {
        if (request?.page == 1) {
          dispatch(sendToDishReducer(CLEAR_ALL_DISH_LIST, ''));
        }
        if (response?.data?.data && response?.data?.data?.length > 0) {
          let dic = {};
          dic.data = response?.data?.data;
          dic.last_page = response?.data?.last_page;
          dispatch(sendToDishReducer(MY_DISH_LIST_KEY, dic));
          return Promise.resolve(response);
        } else {
          dispatch(sendToDishReducer(PULL_TO_REFRESH_MY_DISH, false));
          return Promise.resolve(false);
        }
      } else {
        dispatch(sendToDishReducer(PULL_TO_REFRESH_MY_DISH, false));
        showToastMessage(response.message);
        return Promise.resolve(false);
      }
    } catch (error) {
      showErrorMessage(kSorryError);
      return Promise.resolve(false);
    }
  };
}
export function getChefSelectedCuisineListApi(request) {
  return async dispatch => {
    try {
      const response = await post({
        url: HOME_PAGE_API?.chef_cuisine_list,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      if (response && response.status) {
        if (response?.data?.length) {
          dispatch(
            sendToDishReducer(CHEF_SELECTED_CUISINE_LIST, response?.data),
          );
        }
      } else {
        showToastMessage(response.message);
      }
    } catch (error) {
      showToastMessage(kSorryError);
    }
  };
}
export function getMyDishCuisineListApi(request) {
  return async dispatch => {
    try {
      const response = await post({
        url: HOME_PAGE_API?.my_cuisine_list,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      if (response && response.status) {
        if (response?.data?.length) {
          return Promise.resolve(response);
        } else {
          return Promise.resolve(false);
        }
      } else {
        showToastMessage(response.message);
        return Promise.resolve(false);
      }
    } catch (error) {
      // console.log('error==========', error);
      showToastMessage(kSorryError);
      return Promise.resolve(false);
    }
  };
}

export function getUserHomeListApi(request) {
  return async dispatch => {
    try {
      const response = await post({
        url: HOME_PAGE_API?.user_homepage,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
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
export function getCustomerDishListApi(request) {
  return async dispatch => {
    try {
      const response = await post({
        url: HOME_PAGE_API?.dish_list_customer_side,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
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
export function deleteMyDishApi(request) {
  return async dispatch => {
    try {
      const response = await post({
        url: HOME_PAGE_API?.delete_dish,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      if (response && response.status) {
        showToastMessage(response.message, 'success');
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
export function addCartMyDishApi(request) {
  return async dispatch => {
    // dispatch(loadingShow(true))
    try {
      const response = await post({
        url: HOME_PAGE_API?.add_cart,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      dispatch(loadingShow(false));
      if (response && response.status) {
        showToastMessage(response.message, 'success');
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
export function cartItemListApi(request) {
  return async dispatch => {
    try {
      const response = await post({
        url: HOME_PAGE_API?.cart_list,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      // console.log('response====',response);
      dispatch(loadingShow(false));
      if (response && response.status) {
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
export function getCartCountApi(request) {
  return async dispatch => {
    try {
      const response = await post({
        url: HOME_PAGE_API?.cart_count,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      console.log('response=====getCartCountApi', response);
      if (response && response.status) {
        dispatch(sendToDishReducer(CART_COUNT_TYPE, response?.data));
        dispatch(
          sendToDishReducer(CHEF_ID_CART_COUNT_TYPE, response?.cartdetail),
        );
      } else {
        showToastMessage(response.message);
      }
    } catch (error) {
      showToastMessage(kSorryError);
    }
  };
}

export function confirmOrderApi(request) {
  return async dispatch => {
    try {
      const response = await post({
        url: HOME_PAGE_API?.order,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      if (response && response.status && response?.data) {
        showToastMessage(response?.message, 'success');
        return Promise.resolve(response);
      } else {
        showToastMessage(response?.message);
        return Promise.resolve(false);
      }
    } catch (error) {
      showToastMessage(kSorryError);
      return Promise.resolve(false);
    }
  };
}
export function getMyOrderListApi(request) {
  return async dispatch => {
    try {
      const response = await post({
        url: HOME_PAGE_API?.order_list,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      // console.log('response====-my--order----', response);
      if (response && response.status) {
        return Promise.resolve(response);
      } else {
        showToastMessage(response?.message);
        return Promise.resolve(false);
      }
    } catch (error) {
      showToastMessage(kSorryError);
      return Promise.resolve(false);
    }
  };
}
export function orderStatusUpdateApi(request) {
  return async dispatch => {
    dispatch(loadingShow(true));
    try {
      const response = await post({
        url: HOME_PAGE_API?.order_status,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      // console.log('response====-status--order----', response);
      dispatch(loadingShow(false));
      if (response && response.status) {
        return Promise.resolve(response);
      } else {
        showToastMessage(response?.message);
        return Promise.resolve(false);
      }
    } catch (error) {
      dispatch(loadingShow(false));
      showToastMessage(kSorryError);
      return Promise.resolve(false);
    }
  };
}
export function updateScheduleApi(request, navigation) {
  return async dispatch => {
    dispatch(loadingButton(true));
    try {
      const response = await post({
        url: HOME_PAGE_API?.update_schedule,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      dispatch(loadingButton(false));
      if (response && response.status) {
        showToastMessage(response?.message, 'success');
        navigation.goBack();
      } else {
        showToastMessage(response?.message);
      }
    } catch (error) {
      dispatch(loadingButton(false));
      showToastMessage(kSorryError);
    }
  };
}
export function getScheduleListApi(request) {
  return async dispatch => {
    dispatch(loadingShow(true));
    try {
      const response = await post({
        url: HOME_PAGE_API?.schedule_list,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      dispatch(loadingShow(false));
      if (response && response.status) {
        return Promise.resolve(response);
      } else {
        showToastMessage(response?.message);
        return Promise.resolve(false);
      }
    } catch (error) {
      dispatch(loadingShow(false));
      showToastMessage(kSorryError);
      return Promise.resolve(false);
    }
  };
}
export function getMyWalletDetailApi(request) {
  return async dispatch => {
    try {
      const response = await post({
        url: HOME_PAGE_API?.my_wallet,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      dispatch(loadingShow(false));
      if (response && response.status) {
        return Promise.resolve(response);
      } else {
        showToastMessage(response?.message);
        return Promise.resolve(false);
      }
    } catch (error) {
      dispatch(loadingShow(false));
      showToastMessage(kSorryError);
      return Promise.resolve(false);
    }
  };
}
export function askToDiscountApi(request) {
  return async dispatch => {
    dispatch(loadingShow(true));
    try {
      const response = await post({
        url: HOME_PAGE_API?.discount_request,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      dispatch(loadingShow(false));
      if (response && response.status) {
        return Promise.resolve(response);
      } else {
        showToastMessage(response?.message);
        return Promise.resolve(false);
      }
    } catch (error) {
      dispatch(loadingShow(false));
      showToastMessage(kSorryError);
      return Promise.resolve(false);
    }
  };
}
export function cartDeleteAllItem(request) {
  return async dispatch => {
    dispatch(loadingShow(true));
    try {
      const response = await post({
        url: HOME_PAGE_API?.delete_cart,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      dispatch(loadingShow(false));
      if (response && response.status) {
        showToastMessage(response?.message, 'success');
        return Promise.resolve(response);
      } else {
        showToastMessage(response?.message);
        return Promise.resolve(false);
      }
    } catch (error) {
      dispatch(loadingShow(false));
      showToastMessage(kSorryError);
      return Promise.resolve(false);
    }
  };
}
export function leaveReviewApi(request) {
  return async dispatch => {
    dispatch(loadingButton(true));
    try {
      const response = await post({
        url: HOME_PAGE_API?.leave_review,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      dispatch(loadingButton(false));
      if (response && response.status) {
        showToastMessage(response?.message, 'success');
        return Promise.resolve(true);
      } else {
        showToastMessage(response?.message);
        return Promise.resolve(false);
      }
    } catch (error) {
      dispatch(loadingButton(false));
      showToastMessage(kSorryError);
      return Promise.resolve(false);
    }
  };
}
export function getReviewListApi(request) {
  return async dispatch => {
    dispatch(loadingButton(true));
    try {
      const response = await post({
        url: HOME_PAGE_API?.review_list_customer_side,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      dispatch(loadingButton(false));
      if (response && response.status) {
        return Promise.resolve(response);
      } else {
        showToastMessage(response?.message);
        return Promise.resolve(false);
      }
    } catch (error) {
      dispatch(loadingButton(false));
      showToastMessage(kSorryError);
      return Promise.resolve(false);
    }
  };
}
export function addDiscountReqApi(request) {
  return async dispatch => {
    dispatch(loadingShow(true));
    try {
      const response = await post({
        url: HOME_PAGE_API?.add_discount,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      dispatch(loadingShow(false));
      if (response && response.status) {
        showToastMessage(response?.message, 'success');
        return Promise.resolve(response);
      } else {
        showToastMessage(response?.message);
        return Promise.resolve(false);
      }
    } catch (error) {
      dispatch(loadingShow(false));
      showToastMessage(kSorryError);
      return Promise.resolve(false);
    }
  };
}
export function getTrackingReqApi(request) {
  return async dispatch => {
    try {
      const response = await post({
        url: HOME_PAGE_API?.track_order,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      if (response && response.status) {
        return Promise.resolve(response);
      } else {
        showToastMessage(response?.message);
        return Promise.resolve(false);
      }
    } catch (error) {
      showToastMessage(kSorryError);
      return Promise.resolve(false);
    }
  };
}
export function cancelDaysReqApi(request, navigation) {
  return async dispatch => {
    dispatch(loadingButton(true));
    try {
      const response = await post({
        url: HOME_PAGE_API?.cancelled_policy,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      if (response && response.status) {
        dispatch(loadingButton(false));
        showToastMessage(response?.message, 'success');
        navigation.goBack();
        return Promise.resolve(response);
      } else {
        showToastMessage(response?.message);
        dispatch(loadingButton(false));
        return Promise.resolve(false);
      }
    } catch (error) {
      showToastMessage(kSorryError);
      dispatch(loadingButton(false));
      return Promise.resolve(false);
    }
  };
}
export function setUnavailabilityReqApi(request, navigation) {
  return async dispatch => {
    dispatch(loadingButton(true));
    try {
      const response = await post({
        url: HOME_PAGE_API?.set_unavailability,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      if (response && response.status) {
        dispatch(loadingButton(false));
        showToastMessage(response?.message, 'success');
        navigation.pop(2);
      } else {
        showToastMessage(response?.message);
        dispatch(loadingButton(false));
      }
    } catch (error) {
      showToastMessage(kSorryError);
      dispatch(loadingButton(false));
    }
  };
}
export function notificationListReqApi(request) {
  return async dispatch => {
    try {
      const response = await post({
        url: HOME_PAGE_API?.notification_list,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      if (response && response.status) {
        return Promise.resolve(response);
      } else {
        showToastMessage(response?.message);
        return Promise.resolve(false);
      }
    } catch (error) {
      showToastMessage(kSorryError);
      return Promise.resolve(false);
    }
  };
}
export function updateDeviceTokenReqApi(request) {
  return async dispatch => {
    try {
      const response = await post({
        url: HOME_PAGE_API?.update_device_token,
        data: JSON.stringify(request),
        header: JSON_HEADER,
      });
      // console.log('response---update---device--req-->', response);
    } catch (error) {
      showToastMessage(kSorryError);
      dispatch(loadingButton(false));
    }
  };
}
export function deleteNotificationApi(request) {
  return async dispatch => {
    dispatch(loadingShow(true));
    try {
      const response = await post({
        url: HOME_PAGE_API?.notification_delete,
        header: JSON_HEADER,
        data: JSON.stringify(request),
      });
      // console.log('response--------------',response);
      dispatch(loadingShow(false));
      if (response && response.status) {
        showToastMessage(response.message, 'success');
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
export function cancelOrderReqApi(request) {
  return async dispatch => {
    dispatch(loadingShow(true));
    try {
      const response = await post({
        url: HOME_PAGE_API?.cancel_order,
        header: JSON_HEADER,
        data: JSON.stringify(request),
      });
      // console.log('response--------------',response);
      dispatch(loadingShow(false));
      if (response && response.status) {
        showToastMessage(response.message, 'success');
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
export function reportChefApi(request) {
  return async dispatch => {
    dispatch(loadingShow(true));
    try {
      const response = await post({
        url: HOME_PAGE_API?.chef_report,
        header: JSON_HEADER,
        data: JSON.stringify(request),
      });
      dispatch(loadingShow(false));
      if (response && response.status) {
        showToastMessage(response.message, 'success');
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
