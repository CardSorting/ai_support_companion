-- Add model column to companions table
ALTER TABLE companions
ADD COLUMN model VARCHAR(255) NOT NULL DEFAULT 'sophosympatheia/rogue-rose-103b-v0.2:free';

-- Create rollback function
CREATE OR REPLACE FUNCTION rollback_011() RETURNS void AS $$
BEGIN
    ALTER TABLE companions DROP COLUMN model;
END;
$$ LANGUAGE plpgsql;
