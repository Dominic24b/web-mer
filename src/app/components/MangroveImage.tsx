import React, { useState } from 'react';
import { Dialog, DialogContent, DialogTrigger } from './ui/dialog';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MangroveImageProps {
  src: string;
  alt: string;
  caption?: string;
  priority?: boolean;
  className?: string;
}

export const MangroveImage: React.FC<MangroveImageProps> = ({
  src,
  alt,
  caption,
  priority = false,
  className = ''
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Generate responsive srcSet for different screen sizes
  const generateSrcSet = (baseSrc: string) => {
    const baseName = baseSrc.replace(/\.[^/.]+$/, '');
    return [
      `${baseName}-480w.webp 480w`,
      `${baseName}-768w.webp 768w`,
      `${baseName}-1280w.webp 1280w`,
      `${baseName}-1920w.webp 1920w`
    ].join(', ');
  };

  const sizes = "(max-width: 480px) 100vw, (max-width: 768px) 100vw, (max-width: 1280px) 80vw, 1200px";

  return (
    <div className={`mangrove-image-container ${className}`}>
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogTrigger asChild>
          <div className="cursor-pointer group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
            <ImageWithFallback
              src={src}
              alt={alt}
              className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
              srcSet={generateSrcSet(src)}
              sizes={sizes}
              loading={priority ? "eager" : "lazy"}
              style={{ aspectRatio: '16/9' }}
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-300 flex items-center justify-center">
              <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </div>
            </div>
          </div>
        </DialogTrigger>
        
        <DialogContent className="max-w-4xl max-h-[90vh] p-0">
          <div className="relative">
            <ImageWithFallback
              src={src}
              alt={alt}
              className="w-full h-auto max-h-[80vh] object-contain"
              loading="eager"
            />
            {caption && (
              <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 text-white p-4">
                <p className="text-sm">{caption}</p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
      
      {caption && (
        <div className="mt-2 text-sm text-gray-600 text-center">
          {caption}
        </div>
      )}
    </div>
  );
};