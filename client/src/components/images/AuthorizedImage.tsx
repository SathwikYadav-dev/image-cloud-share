import React, { useEffect, useState } from 'react';

import fetchB from 'utils/fetchBlob.util';

import type { AuthorizedImageProps } from 'components/images/AuthorizedImage.type';

function AuthorizedImage(props: AuthorizedImageProps) {
  const [url, setUrl] = useState<string | null>(null);

  const { src, alt, className } = props;

  useEffect(() => {
    fetchB(src).then((fetchedUrl) => setUrl(fetchedUrl));
  }, [src]);

  return (
    <img src={url ?? undefined} alt={alt} className={className} />
  );
}

export default AuthorizedImage;
