import { useEffect, useState } from 'react';

export default function useAsync(loader, key) {
  const [state, setState] = useState({ data: null, isLoading: true, error: '' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ data: null, isLoading: true, error: '' });
    loader(controller.signal)
      .then((data) => setState({ data, isLoading: false, error: '' }))
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ data: null, isLoading: false, error: error.message });
      });
    return () => controller.abort();
  }, [key, attempt]);

  return { ...state, reload: () => setAttempt((value) => value + 1) };
}
