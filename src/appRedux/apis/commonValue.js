import {firebaseRemoteConfigData} from '../../utils/validation/firebaseRemoteConfig';

// Live urls ---
const BASE_URL = firebaseRemoteConfigData?.url?.base;
const IMAGE_URL = firebaseRemoteConfigData?.url?.media_url;
const PRIVACY_POLICY = firebaseRemoteConfigData?.url?.policy_url;
const TERMS_AND_CON = firebaseRemoteConfigData?.url?.term_url;
const ABOUT_US = firebaseRemoteConfigData?.url?.about_url;

const SOCKET_URL = 'http://3.139.253.39:9001/';

const STRIPE_DEBUG_KEY =
  'Y0d0ZmRHVnpkRjgxTVZCS1NWWlRTRVJrYUZocFpGaHlUMU5OTVhCWGFVaHlNMmhKZUdabmFYazFRbVoyTmpGRVQzQTNOV2htZDJaNk4wbHVTbkpsYW1KQ1VqRTViakYyWWxkclZsWktTR2h2YkZaNFlsbGpTM1U0Wm1OT01YRTRZVEF3WjBWeWRFMHpOMU09UGFuZmFyZVJhbmRvbUAxMjNZMGQwWm1SSFZucGtSamd4VFZaQ1MxTldXbFJUUlZKcllVWm9jRnBHYUhsVU1VNU9UVmhDV0dGVmFIbE5NbWhLWlVkYWJtRllhekZSYlZveVRtcEdSVlF6UVROT1YyaHRaREphTms0d2JIVlRia3BzWVcxS1ExVnFSVFZpYWtZeVdXeGtjbFpzV2t0VFIyaDJZa1phTkZsc2JHcFRNMVUwV20xT1QwMVlSVFJaVkVGM1dqQldlV1JGTUhwT01VMDlVR0Z1Wm1GeVpWSmhibVJ2YlVBeE1qTT0=';
const STRIPE_LIVE_KEY =
  'Y0d0ZmJHbDJaVjgxTVZCS1NWWlRTRVJrYUZocFpGaHlUekJHVDA5MFFYQlFiMVJTU0hCQ1V6ZEpTVVJ0VFV4aWJVZGtWRFZqYUVSRVRYZFhRMlIzVm5Wb09HZHNWM0ZLYlhNNE1tMXRhblJHZFdJMmVrTXlVMWhyZDFZeWJFOHphREF3YlRkc2VUTjVTbFk9UGFuZmFyZVJhbmRvbUAxMjNZMGQwWm1KSGJESmFWamd4VFZaQ1MxTldXbFJUUlZKcllVWm9jRnBHYUhsVWVrSkhWREE1TUZGWVFsRmlNVkpUVTBoQ1ExVjZaRXBUVlZKMFZGVjRhV0pWWkd0V1JGWnFZVVZTUlZSWVpGaFJNbEl6Vm01V2IwOUhaSE5XTTBaTFlsaE5ORTF0TVhSaGJsSkhaRmRKTW1WclRYbFZNV2h5WkRGWmVXSkZPSHBoUkVGM1lsUmtjMlZVVGpWVGJGazlVR0Z1Wm1GeVpWSmhibVJ2YlVBeE1qTT0=';

const kInternetError = "You're offline \n Please check internet connection.";
const kSorryError = 'Sorry, something wrong.';
const kStatus = 'status';
const kMessage = 'message';
const kTrue = true;
const kFalse = false;
const kPost = 'POST';
const kGet = 'GET';
const kPut = 'PUT';
const kUserToken = 'user_token';
const kUserData = 'userData';
const kRememberData = 'remember_me_data';
const KAUthToken = 'auth_token';

const JSON_HEADER = {
  Accept: 'application/json',
  'Content-Type': 'application/json',
};
const MULTI_PART_HEADER = {
  Accept: 'application/json',
  'Content-Type': 'multipart/form-data',
};
const API_FAILED = {
  status: false,
  message: kSorryError,
};
const INTERNET_FAILED = {
  status: false,
  message: kInternetError,
};
export {
  BASE_URL,
  IMAGE_URL,
  JSON_HEADER,
  MULTI_PART_HEADER,
  INTERNET_FAILED,
  API_FAILED,
  kStatus,
  kTrue,
  kFalse,
  kMessage,
  kInternetError,
  kSorryError,
  kPost,
  kGet,
  kPut,
  kUserData,
  kUserToken,
  kRememberData,
  PRIVACY_POLICY,
  TERMS_AND_CON,
  ABOUT_US,
  KAUthToken,
  STRIPE_DEBUG_KEY,
  STRIPE_LIVE_KEY,
  SOCKET_URL,
};
