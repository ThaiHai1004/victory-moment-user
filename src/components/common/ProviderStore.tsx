'use client';

import { makeStore } from '@/store/store';
import { useRef } from 'react';
import { Provider } from 'react-redux';

export function ProviderStore({ children, preloadedState }: { children: React.ReactNode; preloadedState?: any }) {
  const storeRef = useRef(makeStore(preloadedState));
  return <Provider store={storeRef.current}>{children}</Provider>;
}
