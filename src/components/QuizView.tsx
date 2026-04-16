import { useState } from 'react';
import { Category } from '../types';
import { ChevronLeft, ChevronRight, CheckCircle2, Circle, Zap, LayoutGrid, Send } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  category: Category;
  onFinish: (answers: Record<number, number>) => void;
  onBack: () => void;
}

export default function QuizView({ category, onFinish, onBack }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const currentQuestion = category.questions[currentIndex];
  
  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / category.questions.length) * 100;
  const accentColor = category.color || '#8b5cf6';

  const handleSelectAnswer = (optionIndex: number) => {
    setAnswers(prev => ({ ...prev, [currentIndex]: optionIndex }));
  };

  const handleNext = () => {
    if (currentIndex < category.questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const isLastQuestion = currentIndex === category.questions.length - 1;
  const isAnswered = (index: number) => answers[index] !== undefined;

  const optionLetters = ['A', 'B', 'C', 'D', 'E', 'F'];

  return (
    <div className="flex flex-col h-screen max-h-screen">
      {/* Header */}
      <header className="glass-strong border-b border-white/[0.06] px-6 py-4 relative z-20">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] text-white/50 hover:text-white transition-all"
            >
              <ChevronLeft size={18} />
            </button>
            <div>
              <h2 className="font-bold text-white leading-tight text-sm">{category.name}</h2>
              <p className="text-[11px] text-white/30 font-medium tracking-widest uppercase">
                Q{currentIndex + 1} / {category.questions.length}
              </p>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="flex-grow max-w-md">
            <div className="flex items-center gap-3">
              <div className="flex-grow h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: accentColor }}
                  initial={false}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                />
              </div>
              <span className="text-xs font-bold text-white/30 tabular-nums min-w-[36px]">
                {Math.round(progress)}%
              </span>
            </div>
          </div>

          <div 
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider"
            style={{ 
              backgroundColor: `${accentColor}15`,
              color: accentColor
            }}
          >
            <Zap size={12} />
            <span>{answeredCount}/{category.questions.length}</span>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="flex-grow flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-72 glass-strong border-r border-white/[0.06] overflow-y-auto hidden md:block">
          <div className="p-5">
            <div className="flex items-center gap-2 mb-5 text-white/60 text-xs font-bold uppercase tracking-widest">
              <LayoutGrid size={14} style={{ color: accentColor }} />
              <span>Navigator</span>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {category.questions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={cn(
                    "h-9 w-full rounded-lg text-xs font-bold transition-all duration-200",
                    currentIndex === index 
                      ? "text-white shadow-lg" 
                      : isAnswered(index)
                        ? "bg-white/[0.08] text-white/50 hover:bg-white/[0.12]"
                        : "bg-white/[0.03] text-white/20 hover:bg-white/[0.06] hover:text-white/40"
                  )}
                  style={currentIndex === index ? { 
                    backgroundColor: accentColor,
                    boxShadow: `0 0 12px ${accentColor}40`
                  } : {}}
                >
                  {index + 1}
                </button>
              ))}
            </div>

            {/* Sidebar Legend */}
            <div className="mt-6 pt-5 border-t border-white/[0.06] space-y-2.5">
              <div className="flex items-center gap-2 text-[11px] text-white/30">
                <div 
                  className="w-3 h-3 rounded"
                  style={{ backgroundColor: accentColor }}
                />
                <span>Current</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-white/30">
                <div className="w-3 h-3 rounded bg-white/[0.08]" />
                <span>Answered</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-white/30">
                <div className="w-3 h-3 rounded bg-white/[0.03] border border-white/[0.06]" />
                <span>Unanswered</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Area */}
        <main className="flex-grow overflow-y-auto bg-surface mesh-bg">
          <div className="max-w-3xl mx-auto px-6 py-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              >
                {/* Question Card */}
                <div className="glass rounded-2xl p-8 mb-8">
                  <div className="flex items-start justify-between mb-6">
                    <span 
                      className="text-[11px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest"
                      style={{ 
                        backgroundColor: `${accentColor}15`,
                        color: accentColor
                      }}
                    >
                      Question {currentIndex + 1}
                    </span>
                  </div>
                  
                  <h1 className="text-xl md:text-2xl font-bold text-white mb-8 leading-relaxed">
                    {currentQuestion.text}
                  </h1>

                  {/* Options */}
                  <div className="space-y-3">
                    {currentQuestion.options.map((option, idx) => {
                      const isSelected = answers[currentIndex] === idx;

                      return (
                        <motion.button
                          key={idx}
                          onClick={() => handleSelectAnswer(idx)}
                          whileTap={{ scale: 0.99 }}
                          className={cn(
                            "w-full flex items-center gap-4 p-4 rounded-xl border transition-all text-left group",
                            isSelected
                              ? "bg-white/[0.06] border-white/[0.15]"
                              : "bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.04] hover:border-white/[0.1]"
                          )}
                          style={isSelected ? {
                            borderColor: `${accentColor}50`,
                            backgroundColor: `${accentColor}08`,
                            boxShadow: `0 0 20px ${accentColor}10`
                          } : {}}
                        >
                          {/* Letter Badge */}
                          <div 
                            className={cn(
                              "flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-all",
                              isSelected
                                ? "text-white"
                                : "bg-white/[0.04] text-white/30 group-hover:text-white/50"
                            )}
                            style={isSelected ? { backgroundColor: accentColor } : {}}
                          >
                            {isSelected ? (
                              <CheckCircle2 size={16} />
                            ) : (
                              optionLetters[idx]
                            )}
                          </div>
                          <span className={cn(
                            "text-base",
                            isSelected ? "font-semibold text-white" : "text-white/50 group-hover:text-white/70"
                          )}>
                            {option}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="flex items-center gap-2 px-5 py-3 rounded-xl glass border border-white/[0.06] font-semibold text-sm text-white/50 hover:text-white hover:bg-white/[0.06] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <ChevronLeft size={16} />
                Previous
              </button>

              {isLastQuestion ? (
                <button
                  onClick={() => onFinish(answers)}
                  className="flex items-center gap-2 px-8 py-3 rounded-xl font-bold text-sm text-white transition-all hover:scale-[1.03] active:scale-[0.97]"
                  style={{ 
                    backgroundColor: accentColor,
                    boxShadow: `0 0 25px ${accentColor}30, 0 4px 15px ${accentColor}20`
                  }}
                >
                  <Send size={16} />
                  Submit Quiz
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl glass border border-white/[0.08] font-bold text-sm text-white hover:bg-white/[0.08] transition-all"
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
