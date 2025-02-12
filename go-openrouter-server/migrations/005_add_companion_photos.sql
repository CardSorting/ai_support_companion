-- Add image URLs to companions table
ALTER TABLE companions
ADD COLUMN image_url TEXT,
ADD COLUMN image_url_thumbnail TEXT;

-- Add comment to explain the columns
COMMENT ON COLUMN companions.image_url IS 'URL to the original companion image in Supabase Storage';
COMMENT ON COLUMN companions.image_url_thumbnail IS 'URL to the 40x40 thumbnail version of the companion image';

-- Add validation check for URL format
ALTER TABLE companions
ADD CONSTRAINT image_url_format CHECK (
    image_url IS NULL OR 
    image_url ~ '^https?://[^\s/$.?#].[^\s]*$'
),
ADD CONSTRAINT image_url_thumbnail_format CHECK (
    image_url_thumbnail IS NULL OR 
    image_url_thumbnail ~ '^https?://[^\s/$.?#].[^\s]*$'
);

-- Create rollback
-- CREATE OR REPLACE FUNCTION rollback_005() RETURNS void AS $$
-- BEGIN
--     ALTER TABLE companions
--     DROP COLUMN image_url,
--     DROP COLUMN image_url_thumbnail;
-- END;
-- $$ LANGUAGE plpgsql;
