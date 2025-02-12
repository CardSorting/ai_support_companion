-- Note: Execute rollbacks in reverse order of the migrations

DO $$
BEGIN
    -- Rollback for 004_create_conversations_table.sql
    DROP TABLE IF EXISTS conversations;

    -- Rollback for 002_add_user_association_to_companions.sql
    IF EXISTS (
        SELECT 1
        FROM information_schema.columns
        WHERE table_name = 'companions'
        AND column_name = 'creator_id'
    ) THEN
        ALTER TABLE companions DROP COLUMN creator_id;
    END IF;

    -- Rollback for 001_create_companions_table.sql
    DROP TABLE IF EXISTS companions;
END $$;

-- Drop the update_updated_at function if no other tables are using it
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM information_schema.triggers
        WHERE trigger_name LIKE '%_updated_at'
        AND trigger_name NOT IN ('companions_updated_at', 'conversations_updated_at')
    ) THEN
        DROP FUNCTION IF EXISTS update_updated_at();
    END IF;
END $$;

-- Warning: This rollback script will permanently delete all conversations and companions data
