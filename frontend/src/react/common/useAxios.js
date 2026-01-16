import { useEffect, useState } from 'react';
import axios from 'axios';

const defaultConfig = {
  method: 'get', // 기본 GET 요청
  url: '',
  data: null,
  params: null,
  headers: {},
};

const useAxios = ({ config, onSuccess, onError, deps = [], skip = false }) => {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (skip) {
      return;
    }
    const source = axios.CancelToken.source();
    setLoading(true);

    axios({
      cancelToken: source.token,
      ...defaultConfig,
      ...config,
    })
      .then(res => {
        setResponse(res);
        if (onSuccess) {
          onSuccess(res);
        }
      })
      .catch(err => {
        if (!axios.isCancel(err)) {
          setError(err);
          if (onError) {
            onError(err);
          }
        }
      })
      .finally(() => {
        setLoading(false);
      });

    return () => {
      source.cancel(); // 컴포넌트 언마운트 시 요청 취소
    };
  }, deps);

  return { response, loading, error };
};

export default useAxios;
