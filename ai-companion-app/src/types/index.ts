export interface User {
  id: string;
  email: string;
}

export interface Companion {
  id: string;
  name: string;
  description: string;
  instructions: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Conversation {
  id: string;
  companionId: string;
  userId: string;
  messages: Message[];
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp?: string;
}

export interface ApiError {
  message: string;
  status?: number;
}
