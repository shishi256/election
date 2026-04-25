import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'election-guide-progress';

const defaultProgress = {
  sectionsVisited: [],
  quizCompleted: false,
  quizScore: 0,
  quizTotal: 0,
  roleSelected: null,
  roleStepsCompleted: [],
  timelineStagesViewed: [],
  chatMessagesCount: 0,
};

export function useProgress() {
  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...defaultProgress, ...JSON.parse(saved) } : defaultProgress;
    } catch {
      return defaultProgress;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const visitSection = useCallback((section) => {
    setProgress(prev => ({
      ...prev,
      sectionsVisited: prev.sectionsVisited.includes(section)
        ? prev.sectionsVisited
        : [...prev.sectionsVisited, section]
    }));
  }, []);

  const completeQuiz = useCallback((score, total) => {
    setProgress(prev => ({
      ...prev,
      quizCompleted: true,
      quizScore: score,
      quizTotal: total
    }));
  }, []);

  const selectRole = useCallback((role) => {
    setProgress(prev => ({ ...prev, roleSelected: role }));
  }, []);

  const completeRoleStep = useCallback((stepIndex) => {
    setProgress(prev => ({
      ...prev,
      roleStepsCompleted: prev.roleStepsCompleted.includes(stepIndex)
        ? prev.roleStepsCompleted
        : [...prev.roleStepsCompleted, stepIndex]
    }));
  }, []);

  const viewTimelineStage = useCallback((stageId) => {
    setProgress(prev => ({
      ...prev,
      timelineStagesViewed: prev.timelineStagesViewed.includes(stageId)
        ? prev.timelineStagesViewed
        : [...prev.timelineStagesViewed, stageId]
    }));
  }, []);

  const incrementChat = useCallback(() => {
    setProgress(prev => ({
      ...prev,
      chatMessagesCount: prev.chatMessagesCount + 1
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(defaultProgress);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  // Calculate overall percentage
  const totalItems = 14; // 6 sections + 5 timeline + quiz + role + chat
  let completed = 0;
  completed += progress.sectionsVisited.length;
  completed += progress.timelineStagesViewed.length;
  if (progress.quizCompleted) completed += 1;
  if (progress.roleSelected) completed += 1;
  if (progress.chatMessagesCount > 0) completed += 1;
  const percentage = Math.round((completed / totalItems) * 100);

  return {
    progress,
    percentage,
    visitSection,
    completeQuiz,
    selectRole,
    completeRoleStep,
    viewTimelineStage,
    incrementChat,
    resetProgress
  };
}
