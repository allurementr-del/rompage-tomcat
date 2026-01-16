import { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useDetailContext } from '@portfolio/store/portfolioDetailContext';
import useAxios from '@react/common/useAxios';
import Info from '@portfolio/components/detail/Info';
import Stack from '@portfolio/components/detail/Stack';
import DetailContent from '@portfolio/components/detail/DetailContent';
import Pagination from '@portfolio/components/detail/Pagination';
import Question from '@portfolio/components/detail/Question';

const Index = () => {
  const { portfolioId } = useParams();
  const { result, setResult } = useDetailContext();
  const { portfolioInfo } = result;

  const onSuccess = res => {
    const data = res.data;
    if (data.status === 'success') {
      // 성공적으로 데이터를 받았을 때
      setResult({
        portfolioInfo: data.data.portfolioInfo[0],
        portfolioDetail: data.data.portfolioDetail,
        portfolioPrevInfo: data.data.portfolioPrevInfo[0],
        portfolioNextInfo: data.data.portfolioNextInfo[0],
        portfolioQuestion: data.data.portfolioQuestion,
      });
    } else if (data.status === 'fail') {
      // 데이터가 없을 때
      console.log('No portfolios found');
    } else if (data.status === 'error') {
      // 에러가 발생했을 때
      console.error('Error:', data.message);
    }
  };

  const onError = error => {
    console.log('callback error >>>', error);
  };

  const { loading, error } = useAxios({
    config: {
      method: 'get',
      url: '/api/portfolio/info',
      params: { portfolioId },
    },
    onSuccess,
    onError,
    deps: [portfolioId],
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    setResult({
      isMount: true,
    });
  }, []);

  useEffect(() => {
    document.querySelector('.wrap').classList.add('bg-purple-gradation');
  }, []);

  if (!portfolioInfo) return <>no data</>;

  return (
    <>
      <Info />
      <Stack />
      <DetailContent />
      <Question />
      <Pagination />
    </>
  );
};

export default Index;
