import React, { useState } from 'react';

const ImageWithFallback = ({ src, alt, className, fallbackSrc = "https://via.placeholder.com/400x300/f3f4f6/9ca3af?text=No+Image" }) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      setImgSrc(fallbackSrc);
    }
  };

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      onError={handleError}
      loading="lazy"
    />
  );
};

export default ImageWithFallback;