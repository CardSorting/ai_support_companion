import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { supabase } from '../../services/supabase';
import { Button } from './Button';

interface ImageUploadProps {
  onImageUpload: (imageUrl: string, thumbnailUrl: string) => void;
  defaultImage?: string;
  className?: string;
}

export function ImageUpload({ onImageUpload, defaultImage, className = '' }: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [preview, setPreview] = useState<string | undefined>(defaultImage);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file');
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Image size should be less than 5MB');
      return;
    }

    setIsUploading(true);
    setError(null);

    try {
      // Create a preview
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);

      // Upload original image
      const originalFilePath = `companions/${crypto.randomUUID()}-original.${file.name.split('.').pop()}`;
      const { error: uploadError } = await supabase.storage
        .from('companion-images')
        .upload(originalFilePath, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (uploadError) throw uploadError;

      // Get the public URL
      const { data: { publicUrl: imageUrl } } = supabase.storage
        .from('companion-images')
        .getPublicUrl(originalFilePath);

      // Create and upload thumbnail (40x40)
      const thumbnailBlob = await createThumbnail(file, 40, 40);
      const thumbnailPath = originalFilePath.replace('-original', '-thumbnail');
      const { error: thumbnailError } = await supabase.storage
        .from('companion-images')
        .upload(thumbnailPath, thumbnailBlob, {
          cacheControl: '3600',
          upsert: false,
        });

      if (thumbnailError) throw thumbnailError;

      // Get the thumbnail public URL
      const { data: { publicUrl: thumbnailUrl } } = supabase.storage
        .from('companion-images')
        .getPublicUrl(thumbnailPath);

      onImageUpload(imageUrl, thumbnailUrl);
    } catch (err) {
      console.error('Upload error:', err);
      setError('Failed to upload image. Please try again.');
      setPreview(defaultImage);
    } finally {
      setIsUploading(false);
    }
  }, [defaultImage, onImageUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp']
    },
    maxFiles: 1,
    disabled: isUploading
  });

  // Create a thumbnail maintaining aspect ratio
  const createThumbnail = async (file: File, maxWidth: number, maxHeight: number): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.src = URL.createObjectURL(file);
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        // Calculate new dimensions maintaining aspect ratio
        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Failed to get canvas context'));
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error('Failed to create thumbnail'));
              return;
            }
            resolve(blob);
          },
          'image/jpeg',
          0.9
        );
      };
      img.onerror = () => reject(new Error('Failed to load image'));
    });
  };

  return (
    <div className={className}>
      <div
        {...getRootProps()}
        className={`relative border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition-colors
          ${isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}
          ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <input {...getInputProps()} />
        
        {preview ? (
          <div className="relative w-32 h-32 mx-auto">
            <img
              src={preview}
              alt="Preview"
              className="w-full h-full object-cover rounded-lg"
            />
            {!isUploading && (
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  setPreview(undefined);
                  onImageUpload('', '');
                }}
                className="absolute -top-2 -right-2 !p-1 rounded-full"
              >
                ✕
              </Button>
            )}
          </div>
        ) : (
          <div className="space-y-2">
            <div className="text-gray-600">
              {isDragActive ? (
                <p>Drop the image here</p>
              ) : (
                <p>Drag & drop an image here, or click to select</p>
              )}
            </div>
            <p className="text-sm text-gray-500">
              PNG, JPG, WEBP up to 5MB
            </p>
          </div>
        )}

        {isUploading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-50">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          </div>
        )}
      </div>

      {error && (
        <p className="mt-2 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}
