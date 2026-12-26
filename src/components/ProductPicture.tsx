import { imageSrcSet, imageUrl } from '../data/catalog';
import type { ProductImage } from '../data/products';

interface ProductPictureProps {
  image: ProductImage;
  alt: string;
  sizes: string;
  className?: string;
}

/** Shows the whole cover: product titles sit close to the edge and must not be cropped. */
export function ProductPicture({ image, alt, sizes, className = '' }: ProductPictureProps) {
  return (
    <img
      src={imageUrl(image, Math.min(800, image.width))}
      srcSet={imageSrcSet(image)}
      sizes={sizes}
      alt={alt}
      width={image.width}
      height={image.height}
      loading="lazy"
      decoding="async"
      className={`product-picture ${className}`}
    />
  );
}
