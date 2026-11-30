import Image from 'next/image';
import { CONTAIN_IMAGES, IMAGE_SIZES, type School } from '@/lib/data';

type Props = { school: School; className: string; sizes: string; preload?: boolean };

export default function SchoolImage({ school, className, sizes, preload }: Props) {
  if (!school.image) {
    const initials = school.name
      .split(/\s+/)
      .filter((word) => /^[A-Z]/.test(word))
      .slice(0, 3)
      .map((word) => word[0])
      .join('');
    return (
      <div className={`${className} photo-placeholder`} role="img" aria-label={`${school.name}: no campus image available`}>
        <span className="photo-initials" aria-hidden="true">{initials}</span>
        <span className="photo-name" aria-hidden="true">{school.name}</span>
      </div>
    );
  }
  const logo = CONTAIN_IMAGES.has(school.image);
  const { width, height } = IMAGE_SIZES[school.image];
  return (
    <Image
      className={`${className}${logo ? ' contain' : ''}`}
      src={school.image}
      width={width}
      height={height}
      sizes={sizes}
      preload={preload}
      alt={logo ? `${school.name} logo from the official school website` : `${school.name} campus image from the official school website`}
    />
  );
}
