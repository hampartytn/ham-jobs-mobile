import { useEffect } from 'react';

import { preferencesStorage } from '../services/storage/preferencesStorage';
import { sessionHydrated, useAppDispatch, useAppSelector } from '../store';

export const useSessionBootstrap = () => {
  const dispatch = useAppDispatch();
  const isHydrated = useAppSelector(state => state.session.isHydrated);

  useEffect(() => {
    if (isHydrated) {
      return;
    }

    let cancelled = false;

    const hydrate = async () => {
      try {
        const languageCode = await preferencesStorage.getLanguageCode();

        if (!cancelled) {
          dispatch(sessionHydrated({ languageCode }));
        }
      } catch {
        if (!cancelled) {
          dispatch(sessionHydrated({ languageCode: null }));
        }
      }
    };

    hydrate().catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, [dispatch, isHydrated]);
};
