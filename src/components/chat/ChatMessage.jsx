import { format } from 'date-fns';

export default function ChatMessage({ role, content, timestamp }) {
  const isUser = role === 'user';

  const parseMarkdown = (text) => {
    const parts = [];
    let lastIndex = 0;
    
    // Parse **bold** text
    const boldRegex = /\*\*(.*?)\*\*/g;
    let match;
    
    while ((match = boldRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push({ type: 'text', content: text.slice(lastIndex, match.index) });
      }
      parts.push({ type: 'bold', content: match[1] });
      lastIndex = match.index + match[0].length;
    }
    
    if (lastIndex < text.length) {
      parts.push({ type: 'text', content: text.slice(lastIndex) });
    }
    
    return parts.length > 0 ? parts : [{ type: 'text', content: text }];
  };

  const renderContent = () => {
    const lines = content.split('\n');
    
    return lines.map((line, lineIndex) => {
      const isBullet = line.trim().startsWith('•') || line.trim().startsWith('-');
      const lineContent = isBullet ? line.trim().substring(1).trim() : line;
      const parts = parseMarkdown(lineContent);
      
      return (
        <div key={lineIndex} className={isBullet ? 'ml-4' : ''}>
          {isBullet && <span className="mr-2">•</span>}
          {parts.map((part, partIndex) => (
            part.type === 'bold' ? (
              <strong key={partIndex}>{part.content}</strong>
            ) : (
              <span key={partIndex}>{part.content}</span>
            )
          ))}
        </div>
      );
    });
  };

  const timeString = timestamp ? format(new Date(timestamp), 'h:mm a') : '';

  if (isUser) {
    return (
      <div className="flex flex-col items-end mb-4">
        <div className="max-w-[70%] bg-blue-600 text-white rounded-2xl rounded-br-sm px-4 py-2.5">
          <p className="text-sm whitespace-pre-wrap">{content}</p>
        </div>
        {timeString && (
          <span className="text-xs text-slate-400 mt-1">{timeString}</span>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start mb-4">
      <span className="text-xs text-slate-400 mb-1 ml-1">BillMind AI</span>
      <div className="max-w-[70%] bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-4 py-2.5 text-slate-700">
        <div className="text-sm">{renderContent()}</div>
      </div>
      {timeString && (
        <span className="text-xs text-slate-400 mt-1 ml-1">{timeString}</span>
      )}
    </div>
  );
}
