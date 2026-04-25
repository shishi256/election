import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, CheckCircle2, ArrowRight } from 'lucide-react';
import { rolePaths } from '../../data/rolePaths';

export default function RoleSection({ onSelectRole }) {
  const [selectedRole, setSelectedRole] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);

  const handleSelectRole = (role) => {
    setSelectedRole(role);
    setCurrentStep(0);
    setCompletedSteps([]);
    if (onSelectRole) onSelectRole(role.id);
  };

  const handleNext = () => {
    setCompletedSteps(p => p.includes(currentStep) ? p : [...p, currentStep]);
    if (currentStep + 1 < selectedRole.steps.length) {
      setCurrentStep(c => c + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(c => c - 1);
  };

  return (
    <section id="roles" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="bg-orb" style={{ width: 400, height: 400, top: '20%', left: '-5%', background: 'radial-gradient(circle, var(--accent-primary), transparent)' }} />
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 48 }}>
          <h2 className="section-title">Learn by <span className="gradient-text">Your Role</span></h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>Choose your perspective and get personalized election education tailored to you.</p>
        </motion.div>

        {/* Role Cards */}
        {!selectedRole && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, maxWidth: 960, margin: '0 auto' }}>
            {rolePaths.map((role, i) => {
              const Icon = role.icon;
              return (
                <motion.div key={role.id} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }} whileHover={{ y: -8, scale: 1.02 }} onClick={() => handleSelectRole(role)} className="glass-card" style={{ padding: 32, cursor: 'pointer', textAlign: 'center' }}>
                  <motion.div whileHover={{ rotate: [0, -10, 10, 0] }} transition={{ duration: 0.5 }} style={{ width: 72, height: 72, borderRadius: 20, background: `${role.color}20`, border: `2px solid ${role.color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                    <Icon size={32} color={role.color} />
                  </motion.div>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: 10 }}>{role.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: 24 }}>{role.description}</p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, color: role.color, fontWeight: 600, fontSize: '0.9rem' }}>
                    Start Learning <ArrowRight size={16} />
                  </div>
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 3, borderRadius: '0 0 20px 20px', background: role.gradient }} />
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Role Path View */}
        {selectedRole && (
          <motion.div key={selectedRole.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ maxWidth: 800, margin: '0 auto' }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 }}>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setSelectedRole(null)} style={{ padding: '10px 18px', borderRadius: 12, background: 'var(--bg-glass)', border: '1px solid var(--border-glass)', cursor: 'pointer', color: 'var(--text-secondary)', fontFamily: 'var(--font-body)', display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.9rem' }}>
                <ChevronLeft size={16} /> All Roles
              </motion.button>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 42, height: 42, borderRadius: 12, background: selectedRole.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <selectedRole.icon size={22} color="white" />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>{selectedRole.title}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{selectedRole.steps.length} steps</div>
                </div>
              </div>
            </div>

            {/* Step progress dots */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 28, flexWrap: 'wrap' }}>
              {selectedRole.steps.map((_, i) => (
                <motion.div key={i} onClick={() => setCurrentStep(i)} whileHover={{ scale: 1.2 }} style={{ width: 36, height: 36, borderRadius: '50%', background: i === currentStep ? selectedRole.color : completedSteps.includes(i) ? `${selectedRole.color}40` : 'var(--bg-secondary)', border: `2px solid ${i === currentStep ? selectedRole.color : completedSteps.includes(i) ? selectedRole.color : 'var(--border-glass)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 700, color: i === currentStep ? 'white' : completedSteps.includes(i) ? selectedRole.color : 'var(--text-muted)' }}>
                  {completedSteps.includes(i) ? <CheckCircle2 size={16} /> : i + 1}
                </motion.div>
              ))}
            </div>

            {/* Step card */}
            <AnimatePresence mode="wait">
              <motion.div key={currentStep} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }} className="glass-card" style={{ padding: 32, borderLeft: `4px solid ${selectedRole.color}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 14, background: `${selectedRole.color}20`, border: `1px solid ${selectedRole.color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 900, color: selectedRole.color, fontFamily: 'var(--font-heading)' }}>
                    {currentStep + 1}
                  </div>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 800 }}>{selectedRole.steps[currentStep].title}</h3>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: 20 }}>{selectedRole.steps[currentStep].content}</p>
                <div style={{ padding: '12px 16px', borderRadius: 10, background: `${selectedRole.color}10`, border: `1px solid ${selectedRole.color}25`, display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                  <span style={{ fontSize: '1.1rem' }}>💡</span>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.6 }}><strong style={{ color: selectedRole.color }}>Pro Tip: </strong>{selectedRole.steps[currentStep].tip}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Nav buttons */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 20 }}>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleBack} disabled={currentStep === 0} style={{ padding: '10px 22px', borderRadius: 12, background: 'var(--bg-glass)', border: '1px solid var(--border-glass)', cursor: currentStep === 0 ? 'not-allowed' : 'pointer', opacity: currentStep === 0 ? 0.4 : 1, display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-body)', color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                <ChevronLeft size={16} /> Previous
              </motion.button>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Step {currentStep + 1} of {selectedRole.steps.length}</span>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleNext} disabled={currentStep === selectedRole.steps.length - 1 && completedSteps.includes(currentStep)} className="glow-btn" style={{ padding: '10px 22px', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                {currentStep === selectedRole.steps.length - 1 ? 'Complete ✓' : 'Next'} <ChevronRight size={16} />
              </motion.button>
            </div>

            {/* Progress bar */}
            <div style={{ marginTop: 16, height: 4, borderRadius: 2, background: 'var(--bg-secondary)', overflow: 'hidden' }}>
              <motion.div animate={{ width: `${((completedSteps.length) / selectedRole.steps.length) * 100}%` }} style={{ height: '100%', borderRadius: 2, background: selectedRole.gradient }} />
            </div>
            <p style={{ textAlign: 'center', marginTop: 8, fontSize: '0.8rem', color: 'var(--text-muted)' }}>{completedSteps.length}/{selectedRole.steps.length} steps completed</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
