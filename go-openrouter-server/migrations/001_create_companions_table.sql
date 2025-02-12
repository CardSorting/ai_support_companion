-- Create updated_at trigger function if it doesn't exist
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create companions table if it doesn't exist
CREATE TABLE IF NOT EXISTS companions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    personality_traits JSONB NOT NULL,
    model VARCHAR(255) NOT NULL,
    instructions TEXT NOT NULL,
    description TEXT,
    image_url TEXT,
    image_url_thumbnail TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    creator_id UUID,
    creator_name TEXT,
    visibility VARCHAR(20) DEFAULT 'public' CHECK (visibility IN ('public', 'private')),
    category VARCHAR(50) NOT NULL
);

-- Create index for creator_id
CREATE INDEX IF NOT EXISTS idx_companions_creator_id ON companions(creator_id);

-- Add comment to explain creator_id
COMMENT ON COLUMN companions.creator_id IS 'Identifier of the user who created this companion';

-- Add updated_at trigger for companions table if it doesn't exist
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM information_schema.triggers
        WHERE trigger_name = 'companions_updated_at'
        AND event_object_table = 'companions'
    ) THEN
        CREATE TRIGGER companions_updated_at
            BEFORE UPDATE ON companions
            FOR EACH ROW
            EXECUTE FUNCTION update_updated_at();
    END IF;
END $$;
