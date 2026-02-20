import { useState, useEffect, useRef } from 'react';
import { ArrowUp, Sparkles } from 'lucide-react';
import ChatMessage from './ChatMessage';

const SUGGESTIONS = [
  "How much did I spend last month?",
  "Which bills are due this week?",
  "Show my spending by category"
];

const WELCOME_MESSAGE = {
  role: 'assistant',
  content: `Hi! I'm BillMind AI. I have access to all your bill data. Ask me anything like:
- How much did I spend last month?
- Which bills are due this week?
- What's my top spending category?`,
  timestamp: new Date().toISOString()
};

export default function ChatWindow({ messages, onSendMessage, loading }) {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  const allMessages = messages.length === 0 ? [WELCOME_MESSAGE] : messages;
  const showSuggestions = messages.length === 0;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 96) + 'px';
    }
  }, [inputText]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputText.trim() && !loading) {
      onSendMessage(inputText.trim());
      setInputText('');
    }
  };

  const handleSuggestionClick = (suggestion) => {
    onSendMessage(suggestion);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-[700px] mx-auto w-full">
          {allMessages.map((msg, index) => (
            <ChatMessage
              key={index}
              role={msg.role}
              content={msg.content}
              timestamp={msg.timestamp}
            />
          ))}

          {showSuggestions && (
            <div className="flex flex-wrap gap-2 mt-4 mb-6">
              {SUGGESTIONS.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="px-4 py-2.5 border border-slate-200 text-slate-600 rounded-xl hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50/50 transition-all duration-200 text-sm font-medium"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          {loading && (
            <div className="flex flex-col items-start mb-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">BillMind AI</span>
              <div className="bg-white/80 backdrop-blur-sm border border-slate-200/60 rounded-2xl rounded-bl-sm px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="bg-white/60 backdrop-blur-xl border-t border-slate-200/60">
        <div className="max-w-[700px] mx-auto px-4 py-4">
          <form onSubmit={handleSubmit} className="flex gap-2.5 items-end">
            <div className="flex-1 relative">
              <textarea
                ref={textareaRef}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about your bills..."
                disabled={loading}
                rows={1}
                className="w-full px-4 py-3 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 disabled:opacity-50 resize-none text-sm font-medium bg-slate-50/50 placeholder:text-slate-300 transition-all"
                style={{ maxHeight: '96px' }}
              />
            </div>
            <button
              type="submit"
              disabled={!inputText.trim() || loading}
              className="p-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl hover:from-blue-600 hover:to-indigo-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 flex-shrink-0 shadow-md shadow-blue-500/20"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
