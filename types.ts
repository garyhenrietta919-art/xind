
// FIX: Added new AI features to the Feature type.
export type Feature = 'history' | 'heroes' | 'gallery' | 'chatbot' | 'story-generator' | 'image-studio';

// FIX: Export the missing 'ChatMessage' type to resolve the import error in Chatbot.tsx.
export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
