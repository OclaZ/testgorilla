import { useState } from 'react';
import { CATEGORIES } from './data';
import { Category } from './types';
import LandingPage from './components/LandingPage';
import QuizView from './components/QuizView';
import ResultsView from './components/ResultsView';
import { AnimatePresence, motion } from 'framer-motion';

export type Screen = 'landing' | 'quiz' | 'results';

export default function App() {
  const [screen, setScreen] = useState<Screen>('landing');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});

  const handleStartQuiz = (category: Category) => {
    setSelectedCategory(category);
    setUserAnswers({});
    setScreen('quiz');
  };

  const handleFinishQuiz = (answers: Record<number, number>) => {
    setUserAnswers(answers);
    setScreen('results');
  };

  const handleRestart = () => {
    setScreen('landing');
    setSelectedCategory(null);
    setUserAnswers({});
  };

  return (
    <div className="min-h-screen bg-surface text-white font-sans mesh-bg">
      <AnimatePresence mode="wait">
        {screen === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <LandingPage categories={CATEGORIES} onStart={handleStartQuiz} />
          </motion.div>
        )}

        {screen === 'quiz' && selectedCategory && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <QuizView 
              category={selectedCategory} 
              onFinish={handleFinishQuiz}
              onBack={() => setScreen('landing')}
            />
          </motion.div>
        )}

        {screen === 'results' && selectedCategory && (
          <motion.div
            key="results"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <ResultsView 
              category={selectedCategory} 
              userAnswers={userAnswers} 
              onRestart={handleRestart}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
