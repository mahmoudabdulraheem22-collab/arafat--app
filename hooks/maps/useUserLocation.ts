import { useCallback, useState } from 'react';

import { LocationService } from '@/services/maps/LocationService';
import { UserLocationState } from '@/types/maps';

export function useUserLocation() {
  const [state, setState] = useState<UserLocationState>({ status: 'idle' });

  const requestLocation = useCallback(async () => {
    setState({ status: 'requesting' });
    const result = await LocationService.requestForeground();
    setState(result);
    return result;
  }, []);

  const refresh = useCallback(async () => {
    setState({ status: 'requesting' });
    const result = await LocationService.getCurrentPosition();
    setState(result);
    return result;
  }, []);

  const clear = useCallback(() => setState({ status: 'idle' }), []);

  const coords = state.status === 'granted' ? state.coords : null;
  const messageAr =
    state.status === 'denied' || state.status === 'unavailable' || state.status === 'error'
      ? state.messageAr
      : null;

  return {
    state,
    coords,
    messageAr,
    isRequesting: state.status === 'requesting',
    requestLocation,
    refresh,
    clear,
  };
}
