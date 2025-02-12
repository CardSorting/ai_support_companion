DO $$
BEGIN
    -- Check if creator_id column exists
    IF NOT EXISTS (
        SELECT 1
        FROM information_schema.columns
        WHERE table_name = 'companions'
        AND column_name = 'creator_id'
    ) THEN
        -- Add creator_id column if it doesn't exist
        ALTER TABLE companions
        ADD COLUMN creator_id UUID REFERENCES users(id) ON DELETE CASCADE;

        -- Create index on creator_id for faster lookups and joins
        CREATE INDEX idx_companions_creator_id ON companions(creator_id);

        -- Add a comment to explain the relationship
        COMMENT ON COLUMN companions.creator_id IS 'References the user who created this companion';
    END IF;
END $$;

-- Note: Initially setting creator_id as nullable to handle existing data
-- After associating existing companions with users, you can make it NOT NULL:
-- ALTER TABLE companions ALTER COLUMN creator_id SET NOT NULL;
