-- Add category column to companions table
ALTER TABLE companions
ADD COLUMN category VARCHAR(255);

-- Create rollback function
CREATE OR REPLACE FUNCTION rollback_008() RETURNS void AS $$
BEGIN
    ALTER TABLE companions DROP COLUMN category;
END;
$$ LANGUAGE plpgsql;
