import {SOCKET_URL} from '../appRedux/apis/commonValue';
import {DeviceEventEmitter} from 'react-native';
import io from 'socket.io-client';
import {DEVICE_INFO, getDeviceUniqueId, socketInstance} from './helper';

const socketEvent = {
  RatingPopupUpdate: 'RatingPopupUpdate',
};

const socketConnectionCheck = () => {
  if (socketInstance?.socket) {
    socketInstance?.socket?.connect();
    DeviceEventEmitter.emit('connection', true);
  } else {
    socketInit();
  }
};
const socketInit = async () => {
  let uniqueId = await getDeviceUniqueId();

  socketInstance.socket = io(SOCKET_URL, {
    forceNew: true,
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 3000,
    transports: ['websocket'],
    allowUpgrades: false,
    autoConnect: true,
    pingTimeout: 30000,
    query: {
      user_id: global?.userData?.id,
      device_type: DEVICE_INFO.device_type,
      device_unique_id: uniqueId,
      device_token: DEVICE_INFO.device_token,
    },
  });

  socketInstance.socket.on('connect', data => {
    // console.log("-------------Socket connected-------",global?.userData?.id);
    DeviceEventEmitter.emit('connection', true);
  });

  socketInstance.socket.on('disconnect', data => {
    console.log('-------------Socket disconnect-------');
    if (!socketInstance?.isCustomDisconnect) {
      console.log('-------------Socket reconnect-------');
      socketInstance.socket.connect();
    }
  });
  socketInstance.socket.on('connect_error', error => {
    console.log('-------------connect_error-------', error);
  });
  socketInstance.socket.on('error', data => {
    console.log('-------------error-------', data);
  });

  socketInstance.socket.on('rating_listner', response => {
    DeviceEventEmitter.emit('rating_listner', response);
  });
};

const socketReconnect = () => {
  console.log('socketReconnect ----------------------');
  if (socketInstance.socket && !socketInstance.socket?.connected) {
    socketInstance.socket.connect();
  }
};

const socketCustomDisconnect = () => {
  console.log('socketCustomDisconnect ----------------------');
  socketInstance.isCustomDisconnect = true;
  socketInstance.socket.disconnect();
};

const socketCustomLogoutDisconnect = () => {
  console.log('socketCustomLogoutDisconnect ----------------------');
  socketInstance.isCustomDisconnect = true;
  socketInstance.socket.disconnect();
  socketInstance.socket = null;
};
const socketIsConnected = () => {
  console.log(
    'socketIsConnected ----------------------',
    socketInstance.socket?.connected,
  );
  return socketInstance.socket?.connected;
};

const socketEmit = (name, request, cb) => {
  // console.log('socketEmit ----------------------', name, request);
  socketInstance?.socket?.emit(name, request, cb);
};

export {
  socketEvent,
  socketIsConnected,
  socketConnectionCheck,
  socketEmit,
  socketReconnect,
  socketCustomDisconnect,
  socketCustomLogoutDisconnect,
};
