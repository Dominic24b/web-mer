import React from 'react';
import { MangroveImage } from './MangroveImage';

interface MangroveImageData {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  priority?: boolean;
}

interface MangroveGalleryProps {
  images: MangroveImageData[];
  layout?: 'grid' | 'carousel' | 'masonry';
  className?: string;
}

export const MangroveGallery: React.FC<MangroveGalleryProps> = ({
  images,
  layout = 'grid',
  className = ''
}) => {
  const getLayoutClasses = () => {
    switch (layout) {
      case 'grid':
        return 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6';
      case 'carousel':
        return 'flex overflow-x-auto space-x-4 pb-4';
      case 'masonry':
        return 'columns-1 md:columns-2 lg:columns-3 gap-6';
      default:
        return 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6';
    }
  };

  return (
    <div className={`mangrove-gallery ${className}`}>
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Hutan Mangrove Merauke
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Jelajahi keindahan hutan mangrove Merauke dengan jembatan kayu yang menawan. 
          Ekosistem unik ini menawarkan pengalaman alam yang tak terlupakan.
        </p>
      </div>
      
      <div className={getLayoutClasses()}>
        {images.map((image, index) => (
          <MangroveImage
            key={image.id}
            src={image.src}
            alt={image.alt}
            caption={image.caption}
            priority={image.priority || index === 0}
            className={layout === 'carousel' ? 'flex-shrink-0 w-80' : ''}
          />
        ))}
      </div>
    </div>
  );
};