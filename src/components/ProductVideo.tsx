import { useLanguage } from '../context/LanguageContext';
import { imageUrl } from '../data/catalog';
import type { ProductItem } from '../data/products';

/** Waits for a tap, so nobody downloads the video or sees movement they did not ask for. */
export function ProductVideo({ product }: { product: ProductItem }) {
  const { lang } = useLanguage();
  if (!product.video) return null;
  return (
    <video
      src={product.video}
      poster={imageUrl(product.cover)}
      width={product.cover.width}
      height={product.cover.height}
      aria-label={product.videoLabel?.[lang]}
      controls
      muted
      playsInline
      preload="none"
      className="product-video"
    />
  );
}
