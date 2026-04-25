import { motion } from 'framer-motion';
import { Vote, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      padding: '60px 24px 30px',
      borderTop: '1px solid var(--border-glass)',
      background: 'var(--bg-secondary)',
    }}>
      <div style={{
        maxWidth: 1280,
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 24,
      }}>
        <motion.div
          whileHover={{ scale: 1.05 }}
          style={{ display: 'flex', alignItems: 'center', gap: 10 }}
        >
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'var(--gradient-accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Vote size={18} color="white" />
          </div>
          <span style={{
            fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.1rem',
          }}>
            Election<span className="gradient-text">Guide</span> AI
          </span>
        </motion.div>

        <p style={{
          color: 'var(--text-muted)',
          fontSize: '0.9rem',
          textAlign: 'center',
          maxWidth: 500,
          lineHeight: 1.6,
        }}>
          Making democracy accessible through technology. 
          Understanding elections is the first step to building a better future.
        </p>

        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          color: 'var(--text-muted)', fontSize: '0.85rem',
        }}>
          <span>Made with</span>
          <Heart size={14} color="#ef4444" fill="#ef4444" />
          <span>for democracy</span>
        </div>

        <p style={{
          color: 'var(--text-muted)',
          fontSize: '0.75rem',
          opacity: 0.6,
        }}>
          © 2026 Election Guide AI. Educational purposes only.
        </p>
      </div>
    </footer>
  );
}
