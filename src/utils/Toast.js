import {showMessage, hideMessage} from 'react-native-flash-message';
import Colors from '../theme/colors';

export function showToastMessage(message, type = 'danger') {
  showMessage({
    message: message?.message ? message?.message : message,
    type: type,
  });
}
