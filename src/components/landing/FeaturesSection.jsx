import { motion } from 'framer-motion';
import { Bot, Map, BookOpen, Trophy, Users, Globe } from 'lucide-react';

const features = [
  { icon: Bot, color: '#6366f1', title: 'AI Chat Assistant', desc: 'Ask any election question and get instant, clear answers with optional "Explain like I\'m 10" mode.' },
  { icon: Map, color: '#22d3ee', title: 'Interactive Timeline', desc: 'Explore each election stage with beautiful animations, fun facts, and detailed explanations.' },
  { icon: BookOpen, color: '#a855f7', title: 'Visual Step Guide', desc: 'Beautifully designed cards that walk you through the entire election process step by step.' },
  { icon: Trophy, color: '#f59e0b', title: 'Gamified Quiz', desc: '15 carefully crafted questions with instant feedback, explanations, and a score tracker.' },
  { icon: Users, color: '#22c55e', title: 'Role-Based Learning', desc: 'Get a personalized learning path based on whether you\'re a voter, candidate, or just curious.' },
  { icon: Globe, color: '#ef4444', title: 'Global Systems', desc: 'Compare election systems from India, USA, UK, and the EU — all in one place.' },
];

export default function FeaturesSection() {
  return (
    <section style={{ position: 'relative', overflow: 'hidden', background: 'var(--bg-secondary)' }}>
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 60 }}>
          <h2 className="section-title">Everything You Need to <span className="gradient-text">Understand Democracy</span></h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>A complete toolkit for mastering the election process.</p>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 20 }}>
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div key={f.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} whileHover={{ y: -4 }} className="glass-card" style={{ padding: '24px 22px', display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: `${f.color}15`, border: `1px solid ${f.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={22} color={f.color} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 6 }}>{f.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.6 }}>{f.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
