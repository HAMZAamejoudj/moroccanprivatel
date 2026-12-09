import Image from 'next/image';
import { img, type AssetKey } from '@/content/assets';

type Props = {
  k: AssetKey;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  fill?: boolean;
  position?: string;
};

/** next/image wrapper bound to the asset inventory. */
export function Photo({ k, alt, sizes, className = '', priority, fill = true, position }: Props) {
  const r = img(k);
  if (fill) {
    return (
      <Image
        src={r.src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        fetchPriority={priority ? 'high' : undefined}
        className={`object-cover ${className}`}
        style={position ? { objectPosition: position } : undefined}
      />
    );
  }
  return <Image src={r.src} alt={alt} width={r.width} height={r.height} sizes={sizes} priority={priority} className={className} />;
}
