import { cn } from '../lib/utils';
import { Category } from '../types';
import { CheckCircle2, XCircle, RefreshCcw, Home, Award, ChevronDown, ChevronUp } from 'lucide-react';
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

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden mb-8">
        <div className="bg-primary px-8 py-12 text-center text-white">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6">
            <Award size={40} />
          </div>
          <h1 className="text-3xl font-bold mb-2">Quiz Completed!</h1>
          <p className="text-white/80">You've successfully finished the {category.name} module.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100">
          <div className="p-10 text-center">
            <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Final Score</div>
            <div className="text-6xl font-black text-slate-900 mb-1">{score}<span className="text-slate-300">/</span>{total}</div>
            <div className="text-slate-500 font-medium">Questions Correct</div>
          </div>
          <div className="p-10 text-center">
            <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Precision</div>
            <div className="text-6xl font-black text-primary mb-1">{percentage}%</div>
            <div className="text-slate-500 font-medium">Overall Accuracy</div>
          </div>
        </div>

        <div className="p-6 bg-slate-50 flex flex-wrap gap-4 items-center justify-center border-t border-slate-100">
          <button
            onClick={onRestart}
            className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-slate-200 rounded-xl font-bold text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <Home size={18} />
            Back to Categories
          </button>
          <button
            onClick={onRestart}
            className="flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition-all active:scale-95"
          >
            <RefreshCcw size={18} />
            Try Again
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Detailed Review</h2>
        {category.questions.map((question, idx) => {
          const isCorrect = userAnswers[idx] === question.correctAnswer;
          const isExpanded = expandedIndices.includes(idx);

          return (
            <div 
              key={question.id}
              className={`bg-white rounded-xl border-2 transition-all ${isCorrect ? 'border-green-100' : 'border-red-100'}`}
            >
              <button 
                onClick={() => toggleExpand(idx)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <div className="flex items-center gap-4">
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${isCorrect ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                    {isCorrect ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 leading-tight pr-8 line-clamp-1">{question.text}</h3>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mt-1">
                      {isCorrect ? 'Correct Answer' : 'Incorrect Choice'}
                    </p>
                  </div>
                </div>
                {isExpanded ? <ChevronUp size={20} className="text-slate-400" /> : <ChevronDown size={20} className="text-slate-400" />}
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="p-5 pt-0 border-t border-slate-100">
                      <div className="bg-slate-50 p-4 rounded-lg mb-4 text-slate-700 font-medium">
                        {question.text}
                      </div>
                      <div className="space-y-2">
                        {question.options.map((option, optIdx) => {
                          const isUserChoice = userAnswers[idx] === optIdx;
                          const isCorrectChoice = question.correctAnswer === optIdx;
                          
                          return (
                            <div 
                              key={optIdx}
                              className={cn(
                                "flex items-center gap-3 p-3 rounded-lg text-sm border-2",
                                isCorrectChoice 
                                  ? "bg-green-50 border-green-200 text-green-800" 
                                  : isUserChoice
                                    ? "bg-red-50 border-red-200 text-red-800"
                                    : "bg-white border-slate-50 text-slate-500"
                              )}
                            >
                              <div className="flex-shrink-0">
                                {isCorrectChoice ? <CheckCircle2 size={16} /> : isUserChoice ? <XCircle size={16} /> : null}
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
            </div>
          );
        })}
      </div>
    </div>
  );
}

