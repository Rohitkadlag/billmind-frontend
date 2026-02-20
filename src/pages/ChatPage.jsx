import { useState } from 'react';
import { chatWithBills } from '@/api/billsApi';
import ChatWindow from '@/components/chat/ChatWindow';

export default function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async (message) => {
    const userMessage = { 
      role: 'user', 
      content: message,
      timestamp: new Date().toISOString()
    };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const history = messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      const reply = await chatWithBills(message, history);
      
      const assistantMessage = { 
        role: 'assistant', 
        content: reply,
        timestamp: new Date().toISOString()
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage = {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date().toISOString()
      };
      setMessages((prev) => [...prev, errorMessage]);
      console.error('Chat error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col -m-6 lg:-m-8">
      <div className="px-6 lg:px-8 pt-6 lg:pt-8 pb-4">
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Chat AI</h2>
        <p className="text-sm text-slate-400 mt-1">Ask questions about your bills and spending</p>
      </div>
      <div className="flex-1 overflow-hidden">
        <ChatWindow
          messages={messages}
          onSendMessage={handleSendMessage}
          loading={loading}
        />
      </div>
    </div>
  );
}
