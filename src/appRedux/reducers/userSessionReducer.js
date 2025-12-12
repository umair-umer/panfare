import {
  CUISINE_LIST_DATA,
  SHOW_GUEST_USER_POPUP,
  UNREAD_NOTIFICATION_COUNT,
  USER_DATA_KEY,
} from '../constants/userSessionType';

const initialState = {
  unreadNotificationCount: 0,
  userData: null,
  cuisine_list: [],
  showGuestUserPop: false,
};

const userSessionReducer = (state = initialState, action) => {
  const {type, payload} = action;
  switch (type) {
    case USER_DATA_KEY: {
      return {
        ...state,
        userData: payload,
      };
    }
    case UNREAD_NOTIFICATION_COUNT: {
      return {
        ...state,
        unreadNotificationCount: payload,
      };
    }
    case CUISINE_LIST_DATA: {
      return {
        ...state,
        cuisine_list: payload,
      };
    }
    case SHOW_GUEST_USER_POPUP: {
      return {
        ...state,
        showGuestUserPop: payload,
      };
    }
    default:
      return {...state};
  }
};
export default userSessionReducer;
