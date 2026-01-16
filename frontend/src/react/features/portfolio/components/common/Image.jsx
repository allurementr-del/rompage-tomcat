import { useRef, useEffect } from 'react';
import { LazyloadImage } from '@js/common/LazyloadImage';

const Image = ({ src, alt, className = '', width, height }) => {
  const imgRef = useRef();

  useEffect(() => {
    if (imgRef.current) {
      new LazyloadImage(imgRef.current);
    }
  }, []);

  return (
    <img
      ref={imgRef}
      data-src={src}
      alt={alt}
      className={className}
      width={width}
      height={height}
    />
  );
};
export default Image;
