import Image from 'next/image';
import { img, type AssetKey } from '@/content/assets';
type Props = { k: AssetKey; alt: string; sizes: string; className?: string; priority?: boolean; fill?: boolean; position?: string };
export function Photo({ k, alt, sizes, className = '', priority, fill = true, position }: Props) {
  const r = img(k);
  return <>
    <Image src={r.src} alt={r.illustrative ? '' : alt} {...(fill ? {fill: true} : {width: r.width, height: r.height})}
      sizes={sizes} unoptimized loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined}
      className={`${fill ? 'object-cover ' : ''}${className}`} style={position ? {objectPosition: position} : undefined} />
  </>;
}
