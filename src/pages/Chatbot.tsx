import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Trash2, 
  Sparkles, 
  RefreshCw, 
  User, 
  Sprout, 
  HelpCircle,
  Copy,
  Check
} from 'lucide-react';
import { apiService } from '../services/api';
import { useGarden } from '../context/GardenContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { ChatMessage } from '../types';

export const Chatbot: React.FC = () => {
  const { chatHistory, addChatMessage, clearChat, plants, gardens } = useGarden();
  const { user } = useAuth();
  const { success, error } = useToast();

  const [inputMessage, setInputMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    'Why are my tomato leaves turning yellow?',
    'How often should I water coriander in pots?',
    'Can I grow mint indoors on a windowsill?',
    'What vegetables can I grow on my sunny balcony?',
    'Which soil mixture is best for chillies?'
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, isSending]);

  const handleSendMessage = async (textToSend?: string) => {
    const message = (textToSend || inputMessage).trim();
    if (!message || isSending) return;

    setInputMessage('');

    // Add user message to state
    const userMsg: ChatMessage = {
      id: 'msg_' + Date.now().toString(36),
      role: 'user',
      content: message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    addChatMessage(userMsg);

    setIsSending(true);
    try {
      // Prepare history formatted for API
      const historyPayload = chatHistory.slice(-8).map(m => ({
        role: m.role,
        content: m.content
      }));

      const res = await apiService.sendChatMessage(message, historyPayload, gardens, plants);

      if (res.success && res.reply) {
        const botMsg: ChatMessage = {
          id: 'msg_bot_' + Date.now().toString(36),
          role: 'assistant',
          content: res.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestedQuestions: res.suggestedQuestions,
        };
        addChatMessage(botMsg);
      }
    } catch (err: any) {
      error('Chatbot error', err.message || 'Could not communicate with Sprout AI.');
    } finally {
      setIsSending(false);
    }
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    success('Copied to clipboard');
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300 max-w-5xl mx-auto h-[calc(100vh-140px)] flex flex-col">
      {/* Header Bar */}
      <div className="p-4 sm:p-5 rounded-3xl bg-forest text-white shadow-md flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-leaf flex items-center justify-center text-white shadow">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif text-xl font-bold">Sprout AI Gardening Assistant</h1>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-leaf text-white uppercase tracking-wider">
                Gemini AI
              </span>
            </div>
            <p className="text-xs text-sage/80 mt-0.5">
              Trained on organic botanical science • Aware of your {plants.length} garden plants
            </p>
          </div>
        </div>

        <button
          onClick={clearChat}
          className="text-sage/70 hover:text-white p-2 rounded-xl hover:bg-white/10 transition-colors text-xs font-semibold flex items-center gap-1.5"
          title="Clear conversation"
        >
          <Trash2 className="w-4 h-4" />
          <span className="hidden sm:inline">Clear Chat</span>
        </button>
      </div>

      {/* Chat Messages Area */}
      <div className="flex-1 bg-white rounded-3xl border border-sage/80 shadow-sm p-4 sm:p-6 overflow-y-auto space-y-4 custom-scrollbar">
        {chatHistory.map((msg, idx) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id || idx}
              className={`flex gap-3 sm:gap-4 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && (
                <div className="w-8 h-8 rounded-xl bg-forest text-white flex items-center justify-center shrink-0 shadow-sm mt-1">
                  <Sprout className="w-4 h-4 text-leaf-light" />
                </div>
              )}

              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                  isUser
                    ? 'bg-forest text-white rounded-br-none shadow-sm'
                    : 'bg-[#FAF9F3] text-bark border border-sage/60 rounded-bl-none shadow-sm'
                }`}
              >
                {/* Content formatting */}
                <div className="whitespace-pre-line prose prose-sm max-w-none">
                  {msg.content}
                </div>

                <div className="flex items-center justify-between pt-2 mt-2 border-t border-black/5 text-[10px] text-bark-muted/70">
                  <span>{msg.timestamp}</span>
                  {!isUser && (
                    <button
                      onClick={() => handleCopy(msg.content, idx)}
                      className="hover:text-forest flex items-center gap-1 transition-colors"
                      title="Copy response"
                    >
                      {copiedIndex === idx ? <Check className="w-3 h-3 text-leaf" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedIndex === idx ? 'Copied' : 'Copy'}</span>
                    </button>
                  )}
                </div>

                {/* Inline Follow-up suggestion pills from Sprout */}
                {!isUser && msg.suggestedQuestions && msg.suggestedQuestions.length > 0 && (
                  <div className="pt-3 mt-3 border-t border-sage/40 space-y-1.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-leaf">Suggested questions:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {msg.suggestedQuestions.map((q, qIdx) => (
                        <button
                          key={qIdx}
                          onClick={() => handleSendMessage(q)}
                          className="text-[11px] px-2.5 py-1 rounded-lg bg-white hover:bg-sage/50 text-forest border border-sage/80 font-medium transition-colors text-left"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {isUser && (
                <div className="w-8 h-8 rounded-xl bg-leaf text-white flex items-center justify-center shrink-0 font-bold text-xs shadow-sm mt-1">
                  {user?.full_name?.charAt(0) || 'U'}
                </div>
              )}
            </div>
          );
        })}

        {/* Loading Indicator */}
        {isSending && (
          <div className="flex gap-3 items-center text-xs text-bark-muted animate-pulse">
            <div className="w-8 h-8 rounded-xl bg-forest text-white flex items-center justify-center shrink-0">
              <RefreshCw className="w-4 h-4 animate-spin text-leaf-light" />
            </div>
            <div className="p-3.5 rounded-2xl bg-sage/30 text-forest text-xs font-semibold">
              Sprout is analyzing your gardening question...
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Suggested Starters (When few messages) */}
      {chatHistory.length <= 2 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 shrink-0 custom-scrollbar">
          {suggestedQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(q)}
              className="text-xs bg-white hover:bg-sage/40 text-bark px-3.5 py-1.5 rounded-xl border border-sage/80 font-medium whitespace-nowrap transition-colors shadow-sm"
            >
              {q}
            </button>
          ))}
        </div>
      )}

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="bg-white p-2.5 rounded-2xl border border-sage/80 shadow-md flex items-center gap-2 shrink-0"
      >
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder="Ask Sprout anything (e.g. 'Why are my tomato leaves curling?')"
          disabled={isSending}
          className="flex-1 px-4 py-2 text-xs sm:text-sm bg-transparent focus:outline-none text-bark placeholder:text-bark-muted/60"
        />

        <button
          type="submit"
          disabled={!inputMessage.trim() || isSending}
          className="bg-forest hover:bg-forest-light text-white px-4 py-2.5 rounded-xl font-bold text-xs transition-all shadow flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <span>Send</span>
          <Send className="w-3.5 h-3.5 text-leaf-light" />
        </button>
      </form>
    </div>
  );
};
