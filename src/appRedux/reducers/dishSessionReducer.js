import {
  CART_COUNT_TYPE,
  CHEF_ID_CART_COUNT_TYPE,
  CHEF_ID_TYPE,
  CHEF_SELECTED_CUISINE_LIST,
  CLEAR_ALL_DISH_LIST,
  HOME_PAGE_FILTER_DATA,
  MY_DISH_LIST_KEY,
  PAGE_LOADING_MY_DISH,
  PULL_TO_REFRESH_MY_DISH,
  UPDATE_MY_DISH_LIST,
} from '../constants/dishSessionType';

const initialState = {
  myDishList: [],
  myDishPageLoading: false,
  myDishPullToRefresh: false,
  myDishLastPage: 1,
  chefCuisineList: [],
  homePageFilterData: null,
  cartCount: 0,
  chef_id: 0,
  cartChefDetail: null,
};

const dishSessionReducer = (state = initialState, action) => {
  const {type, payload} = action;
  switch (type) {
    // my dish list get -----
    case MY_DISH_LIST_KEY: {
      return {
        ...state,
        myDishList: state.myDishList
          ? state.myDishList.concat(payload.data)
          : payload.data,
        myDishLastPage: payload.last_page,
        myDishPullToRefresh: false,
        myDishPageLoading: false,
      };
    }
    case UPDATE_MY_DISH_LIST: {
      return {
        ...state,
        myDishList: payload,
      };
    }
    case PULL_TO_REFRESH_MY_DISH: {
      return {
        ...state,
        myDishPullToRefresh: payload,
        myDishPageLoading: false,
      };
    }
    case PAGE_LOADING_MY_DISH: {
      return {
        ...state,
        myDishPageLoading: payload,
        myDishPullToRefresh: false,
      };
    }
    case CLEAR_ALL_DISH_LIST: {
      return {
        ...state,
        myDishList: [],
        myDishLastPage: 1,
        myDishPageLoading: false,
        myDishPullToRefresh: false,
      };
    }

    // chef selected cuisine list ---
    case CHEF_SELECTED_CUISINE_LIST: {
      return {
        ...state,
        chefCuisineList: payload,
      };
    }
    // Home page filter apply ---
    case HOME_PAGE_FILTER_DATA: {
      return {
        ...state,
        homePageFilterData: payload,
      };
    }
    // show Cart count ---
    case CART_COUNT_TYPE: {
      return {
        ...state,
        cartCount: payload,
      };
    }
    case CHEF_ID_TYPE: {
      return {
        ...state,
        chef_id: payload,
      };
    }
    case CHEF_ID_CART_COUNT_TYPE: {
      return {
        ...state,
        cartChefDetail: payload,
      };
    }

    default:
      return {...state};
  }
};
export default dishSessionReducer;
