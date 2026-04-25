import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mic, MicOff, Bot, User, Sparkles, Zap } from 'lucide-react';
import { getChatResponse } from '../../services/chatService';
import { useSpeechRecognition } from '../../hooks/useSpeechRecognition';

export default function ChatWindow({ onMessageSent }) {
  const [messages, setMessages] = useState([{
    id: 1, role: 'assistant',
    content: "Hello! 👋 I'm your Election Guide AI. Ask me anything about elections!\n\nTry: \"How do elections work?\" or \"What is voter registration?\""
  }]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [eli10, setEli10] = useState(false);
  const endRef = useRef(null);
  const { isListening, transcript, isSupported, startListening, stopListening } = useSpeechRecognition();

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, isTyping]);
  useEffect(() => { if (transcript) setInput(transcript); }, [transcript]);

  const quickQ = ['How do elections work?', 'What is voter registration?', 'How is the winner decided?', 'What is democracy?', 'Tell me about political parties', 'What happens on voting day?'];

  const handleSend = async (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setMessages(p => [...p, { id: Date.now(), role: 'user', content: msg }]);
    setInput('');
    setIsTyping(true);
    if (onMessageSent) onMessageSent();
    try {
      const res = await getChatResponse(msg, eli10);
      setMessages(p => [...p, { id: Date.now() + 1, role: 'assistant', content: res }]);
    } catch { setMessages(p => [...p, { id: Date.now() + 1, role: 'assistant', content: "Sorry, could you try again?" }]); }
    setIsTyping(false);
  };

  const fmtMsg = (text) => text.split('\n').map((line, i) => {
    line = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    return <div key={i} style={{ marginBottom: 4, paddingLeft: (line.startsWith('•') || line.startsWith('-')) ? 12 : 0 }} dangerouslySetInnerHTML={{ __html: line || '&nbsp;' }} />;
  });

  return (
    <section id="chat" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="bg-orb" style={{ width: 400, height: 400, top: '20%', right: '-5%', background: 'radial-gradient(circle, var(--accent-primary), transparent)' }} />
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 40 }}>
          <h2 className="section-title">AI Chat <span className="gradient-text">Assistant</span></h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>Ask me anything about elections — I'll explain it simply.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card" style={{ maxWidth: 800, margin: '0 auto', overflow: 'hidden', display: 'flex', flexDirection: 'column', height: 600 }}>
          {/* Header */}
          <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-glass)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--gradient-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Bot size={18} color="white" /></div>
              <div><div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Election Guide AI</div><div style={{ fontSize: '0.75rem', color: '#22c55e', display: 'flex', alignItems: 'center', gap: 4 }}><div style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e' }} />Online</div></div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>ELI10</span>
              <motion.button whileTap={{ scale: 0.9 }} onClick={() => setEli10(!eli10)} style={{ width: 44, height: 24, borderRadius: 12, background: eli10 ? 'var(--accent-primary)' : 'var(--bg-secondary)', border: '1px solid var(--border-glass)', cursor: 'pointer', position: 'relative' }}>
                <motion.div animate={{ x: eli10 ? 22 : 2 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }} style={{ width: 18, height: 18, borderRadius: '50%', background: 'white', position: 'absolute', top: 2 }} />
              </motion.button>
            </div>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <AnimatePresence>
              {messages.map(msg => (
                <motion.div key={msg.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', gap: 10, justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                  {msg.role === 'assistant' && <div style={{ width: 30, height: 30, borderRadius: 8, background: 'var(--gradient-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Sparkles size={14} color="white" /></div>}
                  <div style={{ maxWidth: '80%', padding: '12px 16px', borderRadius: msg.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px', background: msg.role === 'user' ? 'var(--accent-primary)' : 'var(--bg-card)', color: msg.role === 'user' ? 'white' : 'var(--text-primary)', fontSize: '0.9rem', lineHeight: 1.6, border: msg.role === 'assistant' ? '1px solid var(--border-glass)' : 'none' }}>{fmtMsg(msg.content)}</div>
                  {msg.role === 'user' && <div style={{ width: 30, height: 30, borderRadius: 8, background: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><User size={14} color="white" /></div>}
                </motion.div>
              ))}
            </AnimatePresence>
            {isTyping && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', gap: 10, alignItems: 'center' }}><div style={{ width: 30, height: 30, borderRadius: 8, background: 'var(--gradient-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Sparkles size={14} color="white" /></div><div style={{ padding: '14px 20px', borderRadius: '16px 16px 16px 4px', background: 'var(--bg-card)', border: '1px solid var(--border-glass)' }}><span className="typing-dot" /><span className="typing-dot" /><span className="typing-dot" /></div></motion.div>}
            <div ref={endRef} />
          </div>

          {/* Quick questions */}
          {messages.length <= 2 && <div style={{ padding: '0 24px 12px', display: 'flex', gap: 8, flexWrap: 'wrap' }}>{quickQ.map(q => <motion.button key={q} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => handleSend(q)} style={{ padding: '6px 14px', borderRadius: 20, background: 'var(--bg-secondary)', border: '1px solid var(--border-glass)', cursor: 'pointer', fontSize: '0.8rem', color: 'var(--accent-primary)', fontWeight: 500, fontFamily: 'var(--font-body)' }}><Zap size={12} style={{ display: 'inline', marginRight: 4, verticalAlign: 'middle' }} />{q}</motion.button>)}</div>}

          {/* Input */}
          <div style={{ padding: '16px 24px', borderTop: '1px solid var(--border-glass)', display: 'flex', gap: 10, alignItems: 'center' }}>
            {isSupported && <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={isListening ? stopListening : startListening} style={{ width: 40, height: 40, borderRadius: 10, background: isListening ? '#ef4444' : 'var(--bg-secondary)', border: '1px solid var(--border-glass)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: isListening ? 'white' : 'var(--text-muted)', flexShrink: 0 }}>{isListening ? <MicOff size={18} /> : <Mic size={18} />}</motion.button>}
            <input type="text" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleSend(); }}} placeholder={isListening ? 'Listening...' : 'Ask about elections...'} style={{ flex: 1, padding: '12px 16px', borderRadius: 12, background: 'var(--bg-secondary)', border: '1px solid var(--border-glass)', color: 'var(--text-primary)', fontSize: '0.9rem', fontFamily: 'var(--font-body)', outline: 'none' }} />
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => handleSend()} disabled={!input.trim()} style={{ width: 44, height: 44, borderRadius: 12, background: input.trim() ? 'var(--gradient-accent)' : 'var(--bg-secondary)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: input.trim() ? 'pointer' : 'default', color: input.trim() ? 'white' : 'var(--text-muted)', flexShrink: 0 }}><Send size={18} /></motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
