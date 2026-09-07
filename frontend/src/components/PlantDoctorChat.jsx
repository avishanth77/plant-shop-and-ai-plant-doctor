import React, { useState, useEffect, useRef } from 'react';
import { chatWithPlantDoctor } from '../api/plantDoctor';

const DEFAULT_SUGGESTIONS_GENERAL = [
  'Why are my leaf tips turning brown?',
  'How often should I water a Snake Plant?',
  'How to eliminate fungus gnats organically?',
  'What are the best low-light indoor plants?',
];

const DEFAULT_SUGGESTIONS_DIAGNOSIS = [
  'How often should I apply the organic remedy?',
  'Will this condition spread to my other plants?',
  'Should I prune the damaged leaves right now?',
  'Is this treatment safe for cats and dogs?',
];

export default function PlantDoctorChat({ diagnosisResult, isOpenExternal, onCloseExternal, onOpenExternal }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'model',
      text: "Hello! 🌿 I'm **Dr. Flora**, your botanical health consultant. Whether you have questions about watering routines, brown tips, pest prevention, or your recent plant scan, ask away!",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [hasNewMessage, setHasNewMessage] = useState(false);
  const [ignoreContext, setIgnoreContext] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Sync external open state if provided
  useEffect(() => {
    if (typeof isOpenExternal === 'boolean') {
      setIsOpen(isOpenExternal);
    }
  }, [isOpenExternal]);

  // When a new diagnosis arrives, announce it in the chat if not already mentioned
  useEffect(() => {
    if (diagnosisResult && diagnosisResult.plant_name) {
      setIgnoreContext(false);
      setMessages((prev) => {
        const alreadyAnnounced = prev.some((m) => m.id === `scan-${diagnosisResult.plant_name}-${diagnosisResult.issue_name}`);
        if (alreadyAnnounced) return prev;

        return [
          ...prev,
          {
            id: `scan-${diagnosisResult.plant_name}-${diagnosisResult.issue_name}`,
            role: 'model',
            text: `📋 **New Scan Linked:** I see you're inspecting a **${diagnosisResult.plant_name}** with **${diagnosisResult.issue_name}** (${diagnosisResult.condition_status}). \n\nFeel free to ask me for detailed steps on treatment, quarantine, or long-term care!`,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ];
      });

      // Pulse the FAB to let the user know chat context is ready
      if (!isOpen) {
        setHasNewMessage(true);
      }
    }
  }, [diagnosisResult, isOpen]);

  // Scroll to bottom when messages update
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, loading]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setHasNewMessage(false);
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  const toggleOpen = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);
    if (nextState && onOpenExternal) onOpenExternal();
    if (!nextState && onCloseExternal) onCloseExternal();
  };

  const handleSendMessage = async (textToSend) => {
    const messageText = (textToSend || input).trim();
    if (!messageText || loading) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: messageText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    // Build history for backend API (gemini roles: 'user' and 'model')
    const historyPayload = messages
      .filter((m) => m.id !== 'welcome')
      .map((m) => ({
        role: m.role === 'model' ? 'model' : 'user',
        text: m.text,
      }));

    const activeDiagnosis = (!ignoreContext && diagnosisResult) ? diagnosisResult : null;

    try {
      const data = await chatWithPlantDoctor({
        message: messageText,
        history: historyPayload,
        diagnosisContext: activeDiagnosis,
      });

      const replyText = data.reply || "I'm having a little trouble connecting with the botanical database right now. Please try asking again!";
      setMessages((prev) => [
        ...prev,
        {
          id: `model-${Date.now()}`,
          role: 'model',
          text: replyText,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch (err) {
      console.error('Chat error:', err);
      const errMsg = err.response?.data?.error || err.message || 'Unable to get an answer right now.';
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'model',
          text: `⚠️ **Connection Issue:** ${errMsg}`,
          isError: true,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        role: 'model',
        text: "Chat cleared! 🌿 How can I assist you with your plants today?",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  // Helper to format basic markdown-style text into React nodes
  const renderFormattedMessage = (text) => {
    if (!text) return null;

    // Split by double newline or single newline for paragraph and list handling
    const lines = text.split('\n');
    return lines.map((line, lineIdx) => {
      const trimmed = line.trim();

      // Bullet points
      if (trimmed.startsWith('* ') || trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
        const content = trimmed.substring(2);
        return (
          <li key={lineIdx} className="chat-list-item">
            {parseInlineMarkdown(content)}
          </li>
        );
      }

      // Numbered items: e.g. "1. " or "2. "
      const numberedMatch = trimmed.match(/^(\d+)\.\s+(.*)/);
      if (numberedMatch) {
        return (
          <div key={lineIdx} className="chat-numbered-item">
            <span className="num-prefix">{numberedMatch[1]}.</span>
            <span>{parseInlineMarkdown(numberedMatch[2])}</span>
          </div>
        );
      }

      // Headings: e.g. "### Heading" or "## Heading"
      if (trimmed.startsWith('### ') || trimmed.startsWith('## ')) {
        const hContent = trimmed.replace(/^#+\s*/, '');
        return (
          <h5 key={lineIdx} className="chat-message-heading">
            {parseInlineMarkdown(hContent)}
          </h5>
        );
      }

      // Empty line spacer
      if (!trimmed) {
        return <div key={lineIdx} className="chat-line-gap" />;
      }

      // Normal paragraph line
      return (
        <p key={lineIdx} className="chat-message-para">
          {parseInlineMarkdown(line)}
        </p>
      );
    });
  };

  // Parse bold and italics inline
  const parseInlineMarkdown = (str) => {
    if (!str) return '';
    // Handle bold: **text**
    const parts = str.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      }
      // Handle italics: *text* or _text_
      const italicParts = part.split(/(\*.*?\*)/g);
      if (italicParts.length > 1) {
        return italicParts.map((sub, j) => {
          if (sub.startsWith('*') && sub.endsWith('*')) {
            return <em key={j}>{sub.slice(1, -1)}</em>;
          }
          return sub;
        });
      }
      return part;
    });
  };

  const currentSuggestions =
    diagnosisResult && !ignoreContext
      ? DEFAULT_SUGGESTIONS_DIAGNOSIS
      : DEFAULT_SUGGESTIONS_GENERAL;

  return (
    <div className="plant-doctor-chat-root">
      {/* Floating Action Button (FAB) */}
      {!isOpen && (
        <button
          type="button"
          className={`plant-doctor-fab ${hasNewMessage ? 'fab-pulse' : ''}`}
          onClick={toggleOpen}
          aria-label="Open Plant Doctor Chatbot"
          title="Chat with Dr. Flora (AI Plant Doctor)"
        >
          <div className="fab-avatar">
            <span className="material-symbols-outlined">psychology</span>
            {hasNewMessage && <span className="fab-dot"></span>}
          </div>
          <div className="fab-label">
            <span className="fab-title">Ask Dr. Flora</span>
            <span className="fab-subtitle">AI Plant Specialist</span>
          </div>
        </button>
      )}

      {/* Expandable Chat Window */}
      {isOpen && (
        <div className="doctor-chat-window animate-slide-up" role="dialog" aria-modal="false">
          {/* Header */}
          <div className="chat-header">
            <div className="chat-header-profile">
              <div className="chat-avatar-wrap">
                <span className="material-symbols-outlined">psychology</span>
                <span className="online-indicator" title="Online & Ready"></span>
              </div>
              <div className="chat-profile-info">
                <h3 className="chat-doctor-name">Dr. Flora, AI Botanist</h3>
                <span className="chat-doctor-status">Verdant Plant Health Specialist</span>
              </div>
            </div>

            <div className="chat-header-controls">
              <button
                type="button"
                className="chat-btn-icon"
                onClick={handleClearChat}
                title="Clear chat history"
                aria-label="Clear chat"
              >
                <span className="material-symbols-outlined">restart_alt</span>
              </button>
              <button
                type="button"
                className="chat-btn-icon"
                onClick={toggleOpen}
                title="Minimize chat"
                aria-label="Minimize chat"
              >
                <span className="material-symbols-outlined">expand_more</span>
              </button>
            </div>
          </div>

          {/* Active Context Banner */}
          {diagnosisResult && !ignoreContext && (
            <div className="chat-context-strip">
              <div className="context-strip-content">
                <span className="material-symbols-outlined">assignment_turned_in</span>
                <span className="context-text">
                  Linked scan: <strong>{diagnosisResult.plant_name}</strong> ({diagnosisResult.issue_name})
                </span>
              </div>
              <button
                type="button"
                className="context-strip-dismiss"
                onClick={() => setIgnoreContext(true)}
                title="Unlink scan context for general plant questions"
              >
                Clear Context
              </button>
            </div>
          )}

          {/* Messages Scroll Area */}
          <div className="chat-messages-container">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`chat-bubble-row ${msg.role === 'user' ? 'row-user' : 'row-model'} ${
                  msg.isError ? 'row-error' : ''
                }`}
              >
                {msg.role === 'model' && (
                  <div className="chat-msg-avatar">
                    <span className="material-symbols-outlined">local_florist</span>
                  </div>
                )}
                <div className="chat-bubble">
                  <div className="chat-bubble-body">{renderFormattedMessage(msg.text)}</div>
                  <div className="chat-bubble-time">{msg.time}</div>
                </div>
              </div>
            ))}

            {loading && (
              <div className="chat-bubble-row row-model">
                <div className="chat-msg-avatar">
                  <span className="material-symbols-outlined">local_florist</span>
                </div>
                <div className="chat-bubble chat-bubble-loading">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <span className="typing-text">Dr. Flora is consulting botanical database...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions Chips */}
          <div className="chat-suggestions-wrap">
            <div className="suggestions-scroll">
              {currentSuggestions.map((prompt, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="suggestion-chip"
                  onClick={() => handleSendMessage(prompt)}
                  disabled={loading}
                >
                  <span className="material-symbols-outlined">chat_bubble_outline</span>
                  <span>{prompt}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Input Box */}
          <div className="chat-input-area">
            <textarea
              ref={inputRef}
              className="chat-textarea"
              placeholder={
                diagnosisResult && !ignoreContext
                  ? `Ask about your ${diagnosisResult.plant_name}...`
                  : 'Ask Dr. Flora anything about plant care...'
              }
              value={input}
              rows={1}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
            />
            <button
              type="button"
              className="chat-send-btn"
              onClick={() => handleSendMessage()}
              disabled={!input.trim() || loading}
              aria-label="Send message"
            >
              <span className="material-symbols-outlined">send</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
