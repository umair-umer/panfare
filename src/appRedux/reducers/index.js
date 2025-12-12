import {combineReducers} from 'redux';
import userSessionReducer from './userSessionReducer';
import loadingReducer from './loadingReducer';
import dishSessionReducer from './dishSessionReducer';

const rootReducer = combineReducers({
  session: userSessionReducer,
  loading: loadingReducer,
  dishSession: dishSessionReducer,
});
export default rootReducer;
