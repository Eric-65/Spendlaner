/*
 * The single data entry point for the UI.
 * To go live, change this import to the real client; nothing else should change.
 */
import { useCallback, useEffect, useState } from 'react';
import * as api from '../mocks/api.js';

export { api };

/**
 * Load data with any api function.
 *   const { data, loading, error, reload } = useSpendlaner('listAgents');
 */
export function useSpendlaner(method, ...args) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const [nonce, setNonce] = useState(0);
  const key = JSON.stringify(args);

  useEffect(() => {
    let cancelled = false;
    api[method](...JSON.parse(key))
      .then((data) => !cancelled && setState({ data, loading: false, error: null }))
      .catch((error) => !cancelled && setState({ data: null, loading: false, error }));
    return () => {
      cancelled = true;
    };
  }, [method, key, nonce]);

  const reload = useCallback(() => {
    setState((s) => ({ ...s, loading: true }));
    setNonce((n) => n + 1);
  }, []);

  return { ...state, reload };
}
