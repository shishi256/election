import { useRef, useCallback } from 'react';
import { useTheme } from './hooks/useTheme';
import { useProgress } from './hooks/useProgress';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HeroSection from './components/landing/HeroSection';
import FeaturesSection from './components/landing/FeaturesSection';
import InteractiveTimeline from './components/timeline/InteractiveTimeline';
import VisualGuide from './components/guide/VisualGuide';
import ChatWindow from './components/chat/ChatWindow';
import QuizSection from './components/quiz/QuizSection';
import RoleSection from './components/roles/RoleSection';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { percentage, visitSection, completeQuiz, selectRole, viewTimelineStage, incrementChat } = useProgress();

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
      visitSection(id);
    }
  }, [visitSection]);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        percentage={percentage}
        onNavigate={scrollToSection}
        activeSection={null}
      />

      <main>
        <HeroSection onNavigate={scrollToSection} />
        <FeaturesSection />
        <InteractiveTimeline
          eli10Mode={false}
          onViewStage={viewTimelineStage}
        />
        <VisualGuide onVisitSection={visitSection} />
        <RoleSection onSelectRole={selectRole} />
        <QuizSection onComplete={completeQuiz} />
        <ChatWindow onMessageSent={incrementChat} />
      </main>

      <Footer />
    </div>
  );
}
