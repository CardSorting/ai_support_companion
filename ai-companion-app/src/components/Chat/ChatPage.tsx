import { useState } from 'react';
import { Button } from '../UI/Button';
import { Input } from '../UI/Input';

export function ChatPage() {
  const [message, setMessage] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    
    // TODO: Implement message sending
    console.log('Sending message:', message);
    setMessage('');
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-4">
      {/* Collapsible Sidebar */}
      <div 
        className={`bg-white rounded-lg shadow transition-all duration-300 ${
          isSidebarOpen ? 'w-64' : 'w-12'
        }`}
      >
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="w-full p-3 flex items-center justify-between border-b border-gray-200 hover:bg-gray-50"
        >
          {isSidebarOpen && <span className="font-medium">Chat History</span>}
          <svg
            className={`w-6 h-6 text-gray-500 transition-transform ${
              isSidebarOpen ? 'rotate-0' : 'rotate-180'
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isSidebarOpen ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7"}
            />
          </svg>
        </button>
        
        {isSidebarOpen && (
          <div className="p-4 space-y-2">
            <div className="p-2 rounded hover:bg-gray-50 cursor-pointer border border-gray-100">
              <h3 className="font-medium">Previous Chat 1</h3>
              <p className="text-sm text-gray-500">2 days ago</p>
            </div>
            <div className="p-2 rounded hover:bg-gray-50 cursor-pointer border border-gray-100">
              <h3 className="font-medium">Previous Chat 2</h3>
              <p className="text-sm text-gray-500">5 days ago</p>
            </div>
            <div className="p-2 rounded hover:bg-gray-50 cursor-pointer border border-gray-100">
              <h3 className="font-medium">Previous Chat 3</h3>
              <p className="text-sm text-gray-500">1 week ago</p>
            </div>
          </div>
        )}
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-white rounded-lg shadow">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* TODO: Replace with actual messages */}
          <div className="bg-blue-50 p-3 rounded-lg max-w-[80%]">
            <p className="text-gray-800">
              Hello! I'm your AI companion. How can I assist you today?
            </p>
          </div>
        </div>
        
        <div className="p-4 border-t">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-1"
            />
            <Button type="submit" disabled={!message.trim()}>
              Send
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
