import { cn } from '../lib/utils';
import { Category } from '../types';
import { CheckCircle2, XCircle, RefreshCcw, Home, Trophy, ChevronDown, ChevronUp, Target, Percent } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  category: Category;
  userAnswers: Record<number, number>;
  onRestart: () => void;
}

export default function ResultsView({ category, userAnswers, onRestart }: Props) {
  const [expandedIndices, setExpandedIndices] = useState<number[]>([]);

  const toggleExpand = (index: number) => {
    setExpandedIndices(prev => 
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const calculateScore = () => {
    let correct = 0;
    category.questions.forEach((q, idx) => {
      if (userAnswers[idx] === q.correctAnswer) {
        correct++;
      }
    });
    return correct;
  };

  const score = calculateScore();
  const total = category.questions.length;
  const percentage = Math.round((score / total) * 100);
  const accentColor = category.color || '#8b5cf6';

  const getGrade = () => {
    if (percentage >= 90) return { label: 'Excellent', color: '#10b981' };
    if (percentage >= 70) return { label: 'Good', color: '#3b82f6' };
    if (percentage >= 50) return { label: 'Pass', color: '#f59e0b' };
    return { label: 'Needs Work', color: '#f43e5e' };
  };
  const grade = getGrade();

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 relative z-10">
      {/* Score Hero */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass rounded-3xl overflow-hidden mb-8"
      >
        {/* Top Gradient Banner */}
        <div 
          className="relative px-8 py-14 text-center overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${accentColor}20 0%, transparent 60%), linear-gradient(225deg, rgba(236,72,153,0.08) 0%, transparent 60%)`
          }}
        >
          {/* Floating Trophy */}
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-6"
            style={{ 
              backgroundColor: `${accentColor}20`,
              boxShadow: `0 0 40px ${accentColor}15`
            }}
          >
            <Trophy size={36} style={{ color: accentColor }} />
          </motion.div>
          
          <h1 className="text-3xl md:text-4xl font-black text-white mb-2">Quiz Completed!</h1>
          <p className="text-white/40">
            You've finished the <span className="text-white/70 font-semibold">{category.name}</span> module
          </p>

          {/* Grade Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="inline-flex items-center gap-2 mt-6 px-4 py-2 rounded-full text-sm font-bold"
            style={{
              backgroundColor: `${grade.color}15`,
              color: grade.color,
              border: `1px solid ${grade.color}30`
            }}
          >
            <Target size={14} />
            {grade.label}
          </motion.div>
        </div>

        {/* Score Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/[0.06]">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="p-10 text-center"
          >
            <div className="text-[11px] font-bold text-white/25 uppercase tracking-[0.15em] mb-3">Final Score</div>
            <div className="text-5xl md:text-6xl font-black text-white mb-1 tabular-nums">
              {score}
              <span className="text-white/15 mx-1">/</span>
              <span className="text-white/30">{total}</span>
            </div>
            <div className="text-white/30 text-sm font-medium">Questions Correct</div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="p-10 text-center"
          >
            <div className="text-[11px] font-bold text-white/25 uppercase tracking-[0.15em] mb-3">Precision</div>
            <div 
              className="text-5xl md:text-6xl font-black mb-1 tabular-nums"
              style={{ color: accentColor }}
            >
              {percentage}
              <span className="text-3xl">%</span>
            </div>
            <div className="text-white/30 text-sm font-medium">Overall Accuracy</div>
          </motion.div>
        </div>

        {/* Action Buttons */}
        <div className="p-6 border-t border-white/[0.06] flex flex-wrap gap-3 items-center justify-center bg-white/[0.02]">
          <button
            onClick={onRestart}
            className="flex items-center gap-2 px-5 py-2.5 glass rounded-xl font-semibold text-sm text-white/60 hover:text-white hover:bg-white/[0.06] transition-all"
          >
            <Home size={16} />
            Categories
          </button>
          <button
            onClick={onRestart}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm text-white transition-all hover:scale-[1.03] active:scale-[0.97]"
            style={{
              backgroundColor: accentColor,
              boxShadow: `0 0 20px ${accentColor}25`
            }}
          >
            <RefreshCcw size={16} />
            Try Again
          </button>
        </div>
      </motion.div>

      {/* Detailed Review */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
          <span className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center">
            <Percent size={14} className="text-white/40" />
          </span>
          Detailed Review
        </h2>

        <div className="space-y-3">
          {category.questions.map((question, idx) => {
            const isCorrect = userAnswers[idx] === question.correctAnswer;
            const isExpanded = expandedIndices.includes(idx);

            return (
              <motion.div
                key={question.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + idx * 0.03 }}
                className={cn(
                  "glass rounded-xl border transition-all",
                  isCorrect ? "border-emerald-500/20" : "border-rose-500/20"
                )}
              >
                <button 
                  onClick={() => toggleExpand(idx)}
                  className="w-full flex items-center justify-between p-4 text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center",
                      isCorrect ? "bg-emerald-500/15 text-emerald-400" : "bg-rose-500/15 text-rose-400"
                    )}>
                      {isCorrect ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                    </div>
                    <div>
                      <h3 className="font-semibold text-white text-sm leading-snug pr-8 line-clamp-1">
                        {question.text}
                      </h3>
                      <p className={cn(
                        "text-[10px] font-bold uppercase tracking-widest mt-0.5",
                        isCorrect ? "text-emerald-400/50" : "text-rose-400/50"
                      )}>
                        {isCorrect ? 'Correct' : 'Incorrect'}
                      </p>
                    </div>
                  </div>
                  <div className="text-white/20">
                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-0 border-t border-white/[0.04]">
                        <div className="bg-white/[0.03] p-3 rounded-lg mb-3 text-white/50 text-sm font-medium mt-3">
                          {question.text}
                        </div>
                        <div className="space-y-1.5">
                          {question.options.map((option, optIdx) => {
                            const isUserChoice = userAnswers[idx] === optIdx;
                            const isCorrectChoice = question.correctAnswer === optIdx;
                            
                            return (
                              <div 
                                key={optIdx}
                                className={cn(
                                  "flex items-center gap-3 p-3 rounded-lg text-sm border",
                                  isCorrectChoice 
                                    ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300" 
                                    : isUserChoice
                                      ? "bg-rose-500/10 border-rose-500/20 text-rose-300"
                                      : "bg-white/[0.02] border-white/[0.04] text-white/30"
                                )}
                              >
                                <div className="flex-shrink-0 w-5 h-5 flex items-center justify-center">
                                  {isCorrectChoice ? (
                                    <CheckCircle2 size={14} className="text-emerald-400" />
                                  ) : isUserChoice ? (
                                    <XCircle size={14} className="text-rose-400" />
                                  ) : null}
                                </div>
                                <span className="font-medium">{option}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
