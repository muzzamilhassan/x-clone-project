"use client";

import { IKImage } from "imagekitio-next";
import NextImage from "next/image";

type ImageType = {
  path: string;
  w?: number;
  h?: number;
  alt: string;
  className?: string;
  tr?: boolean;
};

const urlEndpoint = process.env.NEXT_PUBLIC_URL_ENDPOINT;

const Image = ({ path, w, h, alt, className, tr }: ImageType) => {
  // Handle local images from public directory
  if (path.startsWith('/')) {
    return (
      <NextImage
        src={path}
        width={w || 100}
        height={h || 100}
        alt={alt}
        className={className}
      />
    );
  }

  // Handle ImageKit.io images
  return (
    <IKImage
      urlEndpoint={urlEndpoint || ''}
      path={path}
      {...(tr
        ? { transformation: [{ width: `${w}`, height: `${h}` }] }
        : { width: w, height: h })}
      lqip={{ active: true, quality: 20 }}
      alt={alt}
      className={className}
    />
  );
};

export default Image;
