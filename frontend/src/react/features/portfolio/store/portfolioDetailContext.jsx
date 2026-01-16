import { useContext, useEffect, useState, createContext } from 'react';
import { useParams } from 'react-router-dom';

const DetailContext = createContext();

export const DetailProvider = ({ children }) => {
  const [result, setResult] = useState({
    portfolioInfo: null,
    portfolioDetail: [],
    portfolioQuestion: [],
    portfolioPrevInfo: null,
    portfolioNextInfo: null,
  });
  return <DetailContext.Provider value={{ result, setResult }}>{children}</DetailContext.Provider>;
};

export const useDetailContext = () => {
  const context = useContext(DetailContext);
  if (!context) throw new Error('DetailContext must be used within DetailProvider');
  return context;
};
