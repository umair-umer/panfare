import {logout, saveAuthToken} from '../../utils/helper';
import {
  API_FAILED,
  INTERNET_FAILED,
  JSON_HEADER,
  BASE_URL,
  kPost,
  kUserToken,
  USER_TYPE,
  kGet,
  MULTI_PART_HEADER,
  KAUthToken,
} from './commonValue';
import {GET_AUTH_TOKEN} from './endpoints';
import {getData, setData} from './keyChain';
import {isNetworkAvailable} from './network';

const methodFetchAccessToken = async () => {
  return new Promise(async (resolve, reject) => {
    let header = MULTI_PART_HEADER;
    const formData = new FormData();
    formData.append('access_token', 'panfare_access_token');
    let params = {
      method: kPost,
      headers: {
        ...header,
      },
      body: formData,
    };
    // console.log("body>>>>>",formData);
    let accessToken = await getData(KAUthToken);

    if (!accessToken) {
      let url = BASE_URL + GET_AUTH_TOKEN;
      fetch(url, params).then(async response => {
        let json = await response.json();
        if (json && json.status == true) {
          saveAuthToken(json?.data?.value);
          setData(KAUthToken, json?.data?.value);
          resolve(json?.data?.value);
        } else {
          resolve(false);
        }
      });
    } else {
      resolve(accessToken);
    }
  });
};

export const post = async ({url, data, header = JSON_HEADER}) => {
  const isConnected = await isNetworkAvailable();
  if (isConnected == false) {
    return INTERNET_FAILED;
  }
  let auth_token = {authtoken: null};
  auth_token.authtoken = await methodFetchAccessToken();
  let params = {
    method: kPost,
    headers: {
      ...header,
      ...(global.userToken && {Authorization: 'Bearer ' + global.userToken}),
      ...auth_token,
    },
    body: data,
  };
  // console.log("Api url----------------------", BASE_URL + url);
  // console.log("Api params----------------------", params);

  try {
    const response = await fetch(BASE_URL + url, params);
    const json = await response.json();
    // console.log('json==========', response);
    if (
      response.status == 404 ||
      response.status == 401 ||
      response.status == 402
    ) {
      logout(true);
      return {message: json.message, status: false};
    }
    return json;
  } catch (error) {
    // console.log("Api Failed----------------------", error);
    return API_FAILED;
  } finally {
    // console.log('Api finally----------------------');
  }
};

export const get = async ({url}) => {
  const isConnected = await isNetworkAvailable();
  if (isConnected == false) {
    return INTERNET_FAILED;
  }
  let auth_token = {authtoken: null};
  auth_token.authtoken = await methodFetchAccessToken();

  let params = {
    method: kGet,
    headers: {
      JSON_HEADER,
      ...{Authorization: 'Bearer ' + global.userToken},
      ...auth_token,
    },
  };
  // console.log("Api url----------------------", BASE_URL + url);
  //  console.log('Api params----------------------', params);
  try {
    const response = await fetch(BASE_URL + url, params);
    const json = await response.json();
    //  console.log('json------------------get',json);
    if (
      response.status == 404 ||
      response.status == 401 ||
      response.status == 402
    ) {
      logout(true);
      return {message: json.message, status: false};
    }
    return json;
  } catch (error) {
    // console.log("Api Failed----------------------", error);
    return API_FAILED;
  } finally {
    // console.log('Api finally----------------------');
  }
};
