import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Lightbulb, Info, Zap } from 'lucide-react';
import { electionStages } from '../../data/electionStages';

export default function InteractiveTimeline({ onViewStage, eli10Mode }) {
  const [activeStage, setActiveStage] = useState(null);

  const handleStageClick = (stage) => {
    setActiveStage(activeStage?.id === stage.id ? null : stage);
    if (onViewStage) onViewStage(stage.id);
  };

  return (
    <section id="timeline" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="bg-orb" style={{
        width: 400, height: 400, top: '10%', right: '-5%',
        background: 'radial-gradient(circle, var(--accent-secondary), transparent)',
      }} />

      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: 60 }}
        >
          <h2 className="section-title">
            The Election <span className="gradient-text">Journey</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Follow the democratic process from start to finish. Click on each stage to explore.
          </p>
        </motion.div>

        {/* Timeline line */}
        <div style={{
          position: 'relative',
          maxWidth: 900,
          margin: '0 auto',
        }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute',
            left: 30,
            top: 0,
            bottom: 0,
            width: 3,
            background: 'linear-gradient(to bottom, var(--accent-primary), var(--accent-secondary), var(--accent-tertiary))',
            borderRadius: 3,
            opacity: 0.3,
          }} />

          {/* Stages */}
          {electionStages.map((stage, index) => {
            const Icon = stage.icon;
            const isActive = activeStage?.id === stage.id;

            return (
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                style={{ marginBottom: 24, position: 'relative', paddingLeft: 72 }}
              >
                {/* Node */}
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleStageClick(stage)}
                  className={`timeline-node ${isActive ? 'active' : ''}`}
                  style={{
                    position: 'absolute',
                    left: 12,
                    top: 20,
                    width: 38,
                    height: 38,
                    borderRadius: '50%',
                    background: isActive ? stage.color : 'var(--bg-card)',
                    border: `2px solid ${stage.color}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    zIndex: 5,
                  }}
                >
                  <Icon size={18} color={isActive ? 'white' : stage.color} />
                </motion.div>

                {/* Card */}
                <motion.div
                  whileHover={{ x: 4 }}
                  onClick={() => handleStageClick(stage)}
                  className="glass-card"
                  style={{
                    padding: '20px 24px',
                    cursor: 'pointer',
                    borderLeft: `3px solid ${stage.color}`,
                  }}
                >
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}>
                    <div>
                      <div style={{
                        fontSize: '0.75rem',
                        color: stage.color,
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: 1.5,
                        marginBottom: 4,
                      }}>
                        Stage {index + 1}
                      </div>
                      <h3 style={{
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        marginBottom: 4,
                      }}>
                        {stage.title}
                      </h3>
                      <p style={{
                        color: 'var(--text-secondary)',
                        fontSize: '0.9rem',
                      }}>
                        {stage.shortDesc}
                      </p>
                    </div>
                    <motion.div
                      animate={{ rotate: isActive ? 90 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronRight size={20} color="var(--text-muted)" />
                    </motion.div>
                  </div>

                  {/* Expanded content */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: 'easeInOut' }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div style={{
                          marginTop: 20,
                          paddingTop: 20,
                          borderTop: '1px solid var(--border-glass)',
                        }}>
                          {/* Description */}
                          <p style={{
                            color: 'var(--text-secondary)',
                            lineHeight: 1.7,
                            marginBottom: 20,
                            fontSize: '0.95rem',
                          }}>
                            {eli10Mode ? stage.eli10 : stage.description}
                          </p>

                          {/* Details list */}
                          <div style={{ marginBottom: 20 }}>
                            <h4 style={{
                              fontSize: '0.85rem',
                              fontWeight: 700,
                              textTransform: 'uppercase',
                              letterSpacing: 1,
                              color: stage.color,
                              marginBottom: 12,
                              display: 'flex',
                              alignItems: 'center',
                              gap: 6,
                            }}>
                              <Info size={14} />
                              Key Steps
                            </h4>
                            {stage.details.map((detail, i) => (
                              <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.08 }}
                                style={{
                                  display: 'flex',
                                  alignItems: 'flex-start',
                                  gap: 10,
                                  marginBottom: 8,
                                  fontSize: '0.9rem',
                                  color: 'var(--text-secondary)',
                                }}
                              >
                                <Zap size={14} color={stage.color} style={{ marginTop: 3, flexShrink: 0 }} />
                                {detail}
                              </motion.div>
                            ))}
                          </div>

                          {/* Fun fact */}
                          <div style={{
                            padding: '14px 18px',
                            borderRadius: 12,
                            background: `${stage.color}15`,
                            border: `1px solid ${stage.color}30`,
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: 10,
                          }}>
                            <Lightbulb size={18} color={stage.color} style={{ marginTop: 2, flexShrink: 0 }} />
                            <div>
                              <span style={{
                                fontWeight: 700,
                                fontSize: '0.8rem',
                                color: stage.color,
                              }}>
                                Fun Fact!
                              </span>
                              <p style={{
                                fontSize: '0.85rem',
                                color: 'var(--text-secondary)',
                                marginTop: 2,
                                lineHeight: 1.6,
                              }}>
                                {stage.funFact}
                              </p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
