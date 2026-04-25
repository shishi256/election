import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, BookOpen, MessageCircle, Trophy } from 'lucide-react';
import Scene3D from '../three/Scene3D';

export default function HeroSection({ onNavigate }) {
  return (
    <section id="home" style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      overflow: 'hidden',
    }}>
      {/* Background orbs */}
      <div className="bg-orb" style={{
        width: 500, height: 500, top: '-10%', right: '-10%',
        background: 'radial-gradient(circle, var(--accent-primary), transparent)',
      }} />
      <div className="bg-orb" style={{
        width: 400, height: 400, bottom: '0%', left: '-5%',
        background: 'radial-gradient(circle, var(--accent-secondary), transparent)',
      }} />
      <div className="bg-orb" style={{
        width: 300, height: 300, top: '50%', left: '50%',
        background: 'radial-gradient(circle, var(--accent-tertiary), transparent)',
      }} />

      {/* 3D Scene */}
      <Scene3D />

      {/* Content */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        maxWidth: 1280,
        margin: '0 auto',
        padding: '120px 24px 60px',
        width: '100%',
      }}>
        <div style={{
          maxWidth: 700,
        }}>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 18px',
              borderRadius: 30,
              background: 'var(--bg-glass)',
              border: '1px solid var(--border-glass)',
              backdropFilter: 'blur(10px)',
              marginBottom: 24,
              fontSize: '0.85rem',
              color: 'var(--accent-primary)',
              fontWeight: 600,
            }}
          >
            <Sparkles size={16} />
            AI-Powered Election Education
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              fontWeight: 900,
              lineHeight: 1.05,
              marginBottom: 24,
              letterSpacing: '-0.02em',
            }}
          >
            Understand{' '}
            <span className="gradient-text">Elections</span>
            <br />
            Like Never Before
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.25rem)',
              color: 'var(--text-secondary)',
              lineHeight: 1.7,
              marginBottom: 40,
              maxWidth: 540,
            }}
          >
            Your interactive AI guide to democracy. Explore election processes through 
            stunning visuals, 3D animations, and conversational AI — from registration to results.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            style={{
              display: 'flex',
              gap: 16,
              flexWrap: 'wrap',
            }}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glow-btn"
              onClick={() => onNavigate('guide')}
              style={{ display: 'flex', alignItems: 'center', gap: 8 }}
            >
              <BookOpen size={18} />
              Start Learning
              <ArrowRight size={18} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('chat')}
              style={{
                padding: '14px 32px',
                borderRadius: 14,
                background: 'var(--bg-glass)',
                border: '1px solid var(--border-glass)',
                backdropFilter: 'blur(10px)',
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-heading)',
                fontWeight: 600,
                fontSize: '1rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                transition: 'all 0.3s ease',
              }}
            >
              <MessageCircle size={18} />
              Ask AI
            </motion.button>
          </motion.div>

          {/* Feature pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            style={{
              display: 'flex',
              gap: 12,
              marginTop: 48,
              flexWrap: 'wrap',
            }}
          >
            {[
              { icon: '🗳️', label: 'Interactive Timeline' },
              { icon: '🤖', label: 'AI Chat Assistant' },
              { icon: '🎮', label: 'Quiz Mode' },
              { icon: '🌍', label: 'Global Systems' },
            ].map((pill, i) => (
              <motion.div
                key={pill.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                style={{
                  padding: '8px 16px',
                  borderRadius: 20,
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border-glass)',
                  backdropFilter: 'blur(10px)',
                  fontSize: '0.85rem',
                  color: 'var(--text-secondary)',
                  fontWeight: 500,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span>{pill.icon}</span>
                {pill.label}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        style={{
          position: 'absolute',
          bottom: 30,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          zIndex: 10,
        }}
      >
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: 2, textTransform: 'uppercase' }}>
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            width: 24, height: 40, borderRadius: 12,
            border: '2px solid var(--text-muted)',
            display: 'flex', justifyContent: 'center', paddingTop: 6,
          }}
        >
          <motion.div
            animate={{ opacity: [0, 1, 0], y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              width: 4, height: 8, borderRadius: 2,
              background: 'var(--accent-primary)',
            }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
