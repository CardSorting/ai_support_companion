-- Add creator_name column to companions table
ALTER TABLE companions
ADD COLUMN creator_name VARCHAR(255);

-- Create rollback function
CREATE OR REPLACE FUNCTION rollback_010() RETURNS void AS $$
BEGIN
    ALTER TABLE companions DROP COLUMN creator_name;
END;
$$ LANGUAGE plpgsql;
