-- Add visibility column to companions table
ALTER TABLE companions
ADD COLUMN visibility VARCHAR(20) DEFAULT 'public' CHECK (visibility IN ('public', 'private'));

-- Update existing companions to be public
UPDATE companions
SET visibility = 'public'
WHERE visibility IS NULL;

-- Create rollback function
CREATE OR REPLACE FUNCTION rollback_009() RETURNS void AS $$
BEGIN
    ALTER TABLE companions DROP COLUMN visibility;
END;
$$ LANGUAGE plpgsql;
