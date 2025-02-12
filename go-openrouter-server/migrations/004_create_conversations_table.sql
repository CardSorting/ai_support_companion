-- Create conversations table if it doesn't exist
CREATE TABLE IF NOT EXISTS conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    companion_id UUID NOT NULL REFERENCES companions(id) ON DELETE CASCADE,
    role VARCHAR(50) NOT NULL CHECK (role IN ('user', 'assistant')),
    content TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Add indexes for faster lookups
CREATE INDEX IF NOT EXISTS idx_conversations_user_id ON conversations(user_id);
CREATE INDEX IF NOT EXISTS idx_conversations_companion_id ON conversations(companion_id);
CREATE INDEX IF NOT EXISTS idx_conversations_created_at ON conversations(created_at);

-- Add updated_at trigger for conversations table
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM information_schema.triggers
        WHERE trigger_name = 'conversations_updated_at'
        AND event_object_table = 'conversations'
    ) THEN
        CREATE TRIGGER conversations_updated_at
            BEFORE UPDATE ON conversations
            FOR EACH ROW
            EXECUTE FUNCTION update_updated_at();
    END IF;
END $$;

-- Add comments to explain the table and its columns
COMMENT ON TABLE conversations IS 'Stores chat history between users and companions';
COMMENT ON COLUMN conversations.user_id IS 'References the user participating in the conversation';
COMMENT ON COLUMN conversations.companion_id IS 'References the companion participating in the conversation';
COMMENT ON COLUMN conversations.role IS 'Indicates whether the message is from the user or assistant';
COMMENT ON COLUMN conversations.content IS 'The actual message content';
