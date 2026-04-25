import { useState } from 'react';
import { motion } from 'framer-motion';
import { ToggleLeft, ToggleRight, Globe, MapPin, Users, Calendar, CheckCircle2 } from 'lucide-react';
import { electionStages } from '../../data/electionStages';
import { regions } from '../../data/regions';

export default function VisualGuide({ onVisitSection }) {
  const [eli10, setEli10] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState(null);

  return (
    <section id="guide" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="bg-orb" style={{
        width: 400, height: 400, bottom: '10%', left: '-5%',
        background: 'radial-gradient(circle, var(--accent-tertiary), transparent)',
      }} />

      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: 20 }}
        >
          <h2 className="section-title">
            Step-by-Step <span className="gradient-text">Visual Guide</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Everything you need to know about the election process, explained visually.
          </p>
        </motion.div>

        {/* ELI10 Toggle */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 12,
            marginBottom: 48,
          }}
        >
          <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
            Standard
          </span>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setEli10(!eli10)}
            style={{
              width: 56, height: 30, borderRadius: 15,
              background: eli10 ? 'var(--accent-primary)' : 'var(--bg-card)',
              border: '2px solid',
              borderColor: eli10 ? 'var(--accent-primary)' : 'var(--border-glass)',
              cursor: 'pointer',
              position: 'relative',
              transition: 'all 0.3s ease',
            }}
          >
            <motion.div
              animate={{ x: eli10 ? 26 : 2 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              style={{
                width: 22, height: 22, borderRadius: '50%',
                background: 'white',
                position: 'absolute',
                top: 2,
              }}
            />
          </motion.button>
          <span style={{
            fontSize: '0.9rem',
            color: eli10 ? 'var(--accent-primary)' : 'var(--text-secondary)',
            fontWeight: eli10 ? 700 : 500,
            transition: 'all 0.3s ease',
          }}>
            Explain like I'm 10 🧒
          </span>
        </motion.div>

        {/* Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340, 1fr))',
          gap: 24,
          maxWidth: 1100,
          margin: '0 auto',
        }}>
          {electionStages.map((stage, index) => {
            const Icon = stage.icon;
            return (
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass-card"
                style={{
                  padding: '28px 24px',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Step number background */}
                <div style={{
                  position: 'absolute',
                  top: -10,
                  right: -10,
                  fontSize: '6rem',
                  fontWeight: 900,
                  fontFamily: 'var(--font-heading)',
                  opacity: 0.05,
                  color: stage.color,
                  lineHeight: 1,
                }}>
                  {index + 1}
                </div>

                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                  style={{
                    width: 56, height: 56, borderRadius: 16,
                    background: `${stage.color}20`,
                    border: `1px solid ${stage.color}40`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: 16,
                  }}
                >
                  <Icon size={26} color={stage.color} />
                </motion.div>

                {/* Title */}
                <h3 style={{
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  marginBottom: 8,
                }}>
                  {stage.title}
                </h3>

                {/* Description */}
                <p style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.9rem',
                  lineHeight: 1.7,
                  marginBottom: 16,
                }}>
                  {eli10 ? stage.eli10 : stage.description}
                </p>

                {/* Key points */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {stage.details.slice(0, 3).map((detail, i) => (
                    <div key={i} style={{
                      display: 'flex', alignItems: 'center', gap: 8,
                      fontSize: '0.8rem', color: 'var(--text-muted)',
                    }}>
                      <CheckCircle2 size={12} color={stage.color} />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>

                {/* Bottom accent */}
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: 3,
                  background: stage.color,
                  opacity: 0.5,
                }} />
              </motion.div>
            );
          })}
        </div>

        {/* Region Selector */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginTop: 80, textAlign: 'center' }}
        >
          <h3 style={{
            fontSize: '1.8rem',
            fontWeight: 800,
            marginBottom: 8,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
          }}>
            <Globe size={28} className="gradient-text" />
            <span>Elections Around the <span className="gradient-text">World</span></span>
          </h3>
          <p style={{
            color: 'var(--text-secondary)',
            fontSize: '0.95rem',
            marginBottom: 32,
          }}>
            Select a region to learn about their unique election system
          </p>

          {/* Region buttons */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 12,
            flexWrap: 'wrap',
            marginBottom: 32,
          }}>
            {regions.map(region => (
              <motion.button
                key={region.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedRegion(selectedRegion?.id === region.id ? null : region)}
                className="glass-card"
                style={{
                  padding: '12px 24px',
                  border: selectedRegion?.id === region.id ? '2px solid var(--accent-primary)' : '1px solid var(--border-glass)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: '1rem',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-body)',
                  background: selectedRegion?.id === region.id ? 'var(--glow-primary)' : 'var(--bg-glass)',
                }}
              >
                <span style={{ fontSize: '1.3rem' }}>{region.flag}</span>
                {region.name}
              </motion.button>
            ))}
          </div>

          {/* Selected region details */}
          {selectedRegion && (
            <motion.div
              key={selectedRegion.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="glass-card"
              style={{
                maxWidth: 700,
                margin: '0 auto',
                padding: 32,
                textAlign: 'left',
              }}
            >
              <div style={{
                display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20,
              }}>
                <span style={{ fontSize: '2.5rem' }}>{selectedRegion.flag}</span>
                <div>
                  <h4 style={{ fontSize: '1.4rem', fontWeight: 800 }}>{selectedRegion.name}</h4>
                  <span style={{ color: 'var(--accent-primary)', fontSize: '0.85rem', fontWeight: 600 }}>
                    {selectedRegion.system}
                  </span>
                </div>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: 16,
                marginBottom: 20,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Users size={16} color="var(--accent-primary)" />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Voting Age: <strong style={{ color: 'var(--text-primary)' }}>{selectedRegion.votingAge}+</strong>
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <MapPin size={16} color="var(--accent-secondary)" />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Method: <strong style={{ color: 'var(--text-primary)' }}>{selectedRegion.method}</strong>
                  </span>
                </div>
              </div>

              <div style={{ marginBottom: 16 }}>
                {selectedRegion.keyFeatures.map((feature, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 10,
                      padding: '8px 0',
                      fontSize: '0.9rem',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <CheckCircle2 size={16} color="var(--accent-primary)" />
                    {feature}
                  </motion.div>
                ))}
              </div>

              <div style={{
                padding: '12px 16px',
                borderRadius: 10,
                background: 'var(--glow-primary)',
                fontSize: '0.85rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
              }}>
                💡 <strong>Fun Fact:</strong> {selectedRegion.funFact}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
