-- Create companion-images bucket if it doesn't exist
INSERT INTO storage.buckets (id, name, public)
SELECT 'companion-images', 'companion-images', true
WHERE NOT EXISTS (
    SELECT 1 FROM storage.buckets WHERE id = 'companion-images'
);

-- Allow authenticated users to upload images
CREATE POLICY "Allow authenticated users to upload images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'companion-images' AND
  (LOWER(RIGHT(name, 4)) IN ('.jpg', 'jpeg', '.png') OR LOWER(RIGHT(name, 5)) = '.webp')
);

-- Allow public read access to all images
CREATE POLICY "Allow public read access to images"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'companion-images');

-- Create rollback function
CREATE OR REPLACE FUNCTION rollback_006() RETURNS void AS $$
BEGIN
    -- Delete policies
    DROP POLICY IF EXISTS "Allow authenticated users to upload images" ON storage.objects;
    DROP POLICY IF EXISTS "Allow public read access to images" ON storage.objects;
    
    -- Delete bucket (this will also delete all objects in the bucket)
    DELETE FROM storage.buckets WHERE id = 'companion-images';
END;
$$ LANGUAGE plpgsql;
