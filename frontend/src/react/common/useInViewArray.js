// hooks/useInViewArray.js
import { useEffect, useState, useRef } from 'react';

export default function useInViewArray(items, options = { threshold: 0.1 }) {
  const [visibleStates, setVisibleStates] = useState([]);
  const elementRefs = useRef([]);

  useEffect(() => {
    // 초기화
    setVisibleStates(Array(items.length).fill(false));
    elementRefs.current = elementRefs.current.slice(0, items.length);

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const index = elementRefs.current.findIndex(el => el === entry.target);
        if (entry.isIntersecting && index !== -1) {
          setVisibleStates(prev => {
            const newStates = [...prev];
            newStates[index] = entry.isIntersecting;
            return newStates;
          });
          observer.unobserve(entry.target);
        }
      });
    }, options);

    elementRefs.current.forEach(ref => {
      if (ref) {
        observer.observe(ref);
      }
    });

    return () => observer.disconnect();
  }, [items, JSON.stringify(options)]); // 옵션도 바뀌면 재등록

  return [elementRefs, visibleStates];
}
