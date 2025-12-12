const LOGIN = 'signin';
const CHECK_USER = 'check-user';
const REGISTER = 'signup';
const SETUP_PROFILE = 'create-update-profile';
const EDIT_PROFILE = 'edit-profile';
const RESET_PASSWORD = 'reset-password';
const FORGOT_PASSWORD = 'forgot-password';
const VERIFY_OTP = 'verify-otp';
const RESEND_OTP = 'send-otp';
const LOGOUT = 'logout';
const GET_PROFILE = 'get-profile';
const CHANGE_PASSWORD = 'change-password';
const DELETE_ACCOUNT = 'delete-account';
const GET_AUTH_TOKEN = 'get-auth-token';
const NOTIFICATION_SETTING = 'update-notification-status';
const UPDATE_CHEF_STATUS = 'update-chef-status';
const UPDATE_DEVICE_TOKEN = 'update-device-token';
const APP_SETTINGS = 'version-control';
const CREATE_CONNECT = 'create-connect';
const NOTIFICATION_COUNT = 'notification-count';
const ADDRESS_API = {
  add_address: 'add-address',
  edit_address: 'edit-address',
  delete_address: 'delete-address',
  address_list: 'address-list',
  default_address: 'default-address',
};
const CHEF_REQUEST_API = {
  cuisine_list: 'cuisine-list',
  chef_request: 'chef-request',
};
const HOME_PAGE_API = {
  add_dish: 'add-dish',
  edit_dish: 'edit-dish',
  delete_dish: 'delete-dish',
  dish_list: 'dish-list',
  chef_cuisine_list: 'chef-cuisine-list',
  user_homepage: 'user-homepage',
  dish_list_customer_side: 'dish-list-customer-side',
  add_cart: 'add-cart',
  cart_list: 'cart-list',
  cart_count: 'cart-count',
  create_payment_intent: 'create-payment-intent',
  order: 'order',
  order_list: 'order-list',
  order_status: 'order-status',
  update_schedule: 'update-schedule',
  schedule_list: 'schedule-list',
  discount_request: 'discount-request',
  add_discount: 'add-discount',
  my_wallet: 'my-wallet',
  leave_review: 'leave-review',
  review_list_customer_side: 'review-list-customer-side',
  track_order: 'track-order',
  cancelled_policy: 'cancelled-policy',
  set_unavailability: 'set-unavailability',
  update_device_token: 'update-device-token',
  notification_list: 'notification-list',
  cancel_order: 'cancel-order',
  notification_delete: 'notification-delete',
  delete_cart: 'delete-cart',
  chef_report: 'chef-report',
  my_cuisine_list: 'my-cuisine-list',
};

export {
  LOGIN,
  CHECK_USER,
  REGISTER,
  SETUP_PROFILE,
  RESET_PASSWORD,
  FORGOT_PASSWORD,
  VERIFY_OTP,
  RESEND_OTP,
  LOGOUT,
  GET_PROFILE,
  CHANGE_PASSWORD,
  DELETE_ACCOUNT,
  GET_AUTH_TOKEN,
  NOTIFICATION_SETTING,
  UPDATE_DEVICE_TOKEN,
  APP_SETTINGS,
  EDIT_PROFILE,
  ADDRESS_API,
  CHEF_REQUEST_API,
  HOME_PAGE_API,
  UPDATE_CHEF_STATUS,
  CREATE_CONNECT,
  NOTIFICATION_COUNT,
};
