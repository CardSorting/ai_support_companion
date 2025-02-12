import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { supabase } from '../../services/supabase';
import { Button } from './Button';

interface ImageUploadProps {
  onImageUpload: (imageUrl: string, thumbnailUrl: string) => void;
  defaultImage?: string;
  defaultThumbnail?: string;
  className?: string;
}

export function ImageUpload({ onImageUpload, defaultImage, defaultThumbnail, className = '' }: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [preview, setPreview] = useState<string | undefined>(defaultImage);
  const [thumbnailPreview, setThumbnailPreview] = useState<string | undefined>(defaultThumbnail);
  const [error, setError] = useState<string | null>(null);

  const validateAndUploadImage = async (file: File, isThumbnail: boolean = false): Promise<string> => {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      throw new Error('Please upload an image file');
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      throw new Error('Image size should be less than 5MB');
    }

    const suffix = isThumbnail ? '-thumbnail' : '-original';
    const filePath = `companions/${crypto.randomUUID()}${suffix}.${file.name.split('.').pop()}`;
    
    const { error: uploadError } = await supabase.storage
      .from('companion-images')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (uploadError) throw uploadError;

    const { data: { publicUrl } } = supabase.storage
      .from('companion-images')
      .getPublicUrl(filePath);

    return publicUrl;
  };

  const onDropMainImage = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setIsUploading(true);
    setError(null);

    try {
      // Create a preview
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);

      // Upload original image
      const imageUrl = await validateAndUploadImage(file);
      
      // If no thumbnail is uploaded yet, use the main image URL for both
      onImageUpload(imageUrl, thumbnailPreview || imageUrl);
    } catch (err) {
      console.error('Upload error:', err);
      setError(err instanceof Error ? err.message : 'Failed to upload image. Please try again.');
      setPreview(defaultImage);
    } finally {
      setIsUploading(false);
    }
  }, [defaultImage, onImageUpload, thumbnailPreview]);

  const onDropThumbnail = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setIsUploading(true);
    setError(null);

    try {
      // Create a preview
      const objectUrl = URL.createObjectURL(file);
      setThumbnailPreview(objectUrl);

      // Upload thumbnail image
      const thumbnailUrl = await validateAndUploadImage(file, true);
      
      // Update URLs keeping the existing main image URL
      if (preview) {
        onImageUpload(preview, thumbnailUrl);
      }
    } catch (err) {
      console.error('Upload error:', err);
      setError('Failed to upload image. Please try again.');
      setPreview(defaultImage);
    } finally {
      setIsUploading(false);
    }
  }, [defaultImage, onImageUpload]);

  const { getRootProps: getMainImageRootProps, getInputProps: getMainImageInputProps, isDragActive: isMainImageDragActive } = useDropzone({
    onDrop: onDropMainImage,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp']
    },
    maxFiles: 1,
    disabled: isUploading
  });

  const { getRootProps: getThumbnailRootProps, getInputProps: getThumbnailInputProps, isDragActive: isThumbnailDragActive } = useDropzone({
    onDrop: onDropThumbnail,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp']
    },
    maxFiles: 1,
    disabled: isUploading
  });
  
  return (
    <div className={`${className} space-y-4`}>
      <div>
        <h3 className="text-sm font-medium text-gray-700 mb-2">Companion Card Image</h3>
        <div
          {...getMainImageRootProps()}
          className={`relative border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition-colors
            ${isMainImageDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}
            ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}
          `}
        >
          <input {...getMainImageInputProps()} />
          
          {preview ? (
            <div className="relative w-32 h-32 mx-auto">
              <img
                src={preview}
                alt="Main Preview"
                className="w-full h-full object-cover rounded-lg"
              />
              {!isUploading && (
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    setPreview(undefined);
                    onImageUpload('', thumbnailPreview || '');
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
                {isMainImageDragActive ? (
                  <p>Drop the main image here</p>
                ) : (
                  <p>Drag & drop main image here, or click to select</p>
                )}
              </div>
              <p className="text-sm text-gray-500">
                PNG, JPG, WEBP up to 5MB
              </p>
            </div>
          )}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-medium text-gray-700 mb-2">Companion Profile Avatar (40x40)</h3>
        <div
          {...getThumbnailRootProps()}
          className={`relative border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition-colors
            ${isThumbnailDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}
            ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}
          `}
        >
          <input {...getThumbnailInputProps()} />
          
          {thumbnailPreview ? (
            <div className="relative w-10 h-10 mx-auto">
              <img
                src={thumbnailPreview}
                alt="Thumbnail Preview"
                className="w-full h-full object-cover rounded-lg"
              />
              {!isUploading && (
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    setThumbnailPreview(undefined);
                    onImageUpload(preview || '', '');
                  }}
                  className="absolute -top-2 -right-2 !p-1 rounded-full scale-75"
                >
                  ✕
                </Button>
              )}
            </div>
          ) : (
            <div className="space-y-2">
              <div className="text-gray-600">
                {isThumbnailDragActive ? (
                  <p>Drop the thumbnail here</p>
                ) : (
                  <p>Drag & drop thumbnail here, or click to select</p>
                )}
              </div>
              <p className="text-sm text-gray-500">
                Will be displayed at 40x40
              </p>
            </div>
          )}
        </div>
      </div>

      {isUploading && (
        <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-50">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
      )}

      {error && (
        <p className="mt-2 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}
