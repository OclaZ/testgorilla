import { useState } from 'react';
import { Category, Question } from '../types';
import { ChevronLeft, ChevronRight, CheckCircle2, Circle, Clock, LayoutGrid } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface Props {
  category: Category;
  onFinish: (answers: Record<number, number>) => void;
  onBack: () => void;
}

export default function QuizView({ category, onFinish, onBack }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const currentQuestion = category.questions[currentIndex];
  
  const progress = (Object.keys(answers).length / category.questions.length) * 100;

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

  return (
    <div className="flex flex-col h-screen max-h-screen">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-500"
            >
              <ChevronLeft size={20} />
            </button>
            <div>
              <h2 className="font-bold text-slate-900 leading-tight">{category.name}</h2>
              <p className="text-xs text-slate-500 font-medium tracking-wide uppercase">Question {currentIndex + 1} of {category.questions.length}</p>
            </div>
          </div>
          
          <div className="flex-grow max-w-xl">
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary transition-all duration-300 ease-out"
                style={{ width: `${progress}%`, backgroundColor: category.color }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg text-slate-600 font-medium text-sm">
            <Clock size={16} />
            <span>Prep Mode</span>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="flex-grow flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-80 bg-white border-r border-slate-200 overflow-y-auto hidden md:block">
          <div className="p-6">
            <div className="flex items-center gap-2 mb-6 text-slate-900 font-semibold">
              <LayoutGrid size={18} className="text-primary" />
              <span>Question Navigator</span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {category.questions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={cn(
                    "h-10 w-full rounded-lg text-sm font-semibold transition-all border-2",
                    currentIndex === index 
                      ? "border-primary bg-primary text-white" 
                      : isAnswered(index)
                        ? "border-slate-100 bg-slate-100 text-slate-700"
                        : "border-slate-100 bg-white text-slate-400 hover:border-slate-200"
                  )}
                  style={currentIndex === index ? { 
                    backgroundColor: category.color,
                    borderColor: category.color 
                  } : {}}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Area */}
        <main className="flex-grow bg-slate-50 overflow-y-auto">
          <div className="max-w-3xl mx-auto px-6 py-12">
            <div className="bg-white rounded-xl shadow-subtle border border-slate-200 p-8 mb-8">
              <div className="flex items-start justify-between mb-8">
                <span className="text-sm font-bold text-primary bg-primary/10 px-3 py-1 rounded-full uppercase tracking-wider">
                  Question {currentIndex + 1}
                </span>
              </div>
              
              <h1 className="text-2xl font-bold text-slate-900 mb-8 leading-snug">
                {currentQuestion.text}
              </h1>

              <div className="space-y-3">
                {currentQuestion.options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectAnswer(idx)}
                    className={cn(
                      "w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left group",
                      answers[currentIndex] === idx
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-slate-100 bg-white hover:border-slate-200"
                    )}
                    style={answers[currentIndex] === idx ? { 
                      borderColor: category.color,
                      backgroundColor: category.color ? `${category.color}05` : undefined
                    } : {}}
                  >
                    <div className={cn(
                      "flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
                      answers[currentIndex] === idx
                        ? "border-primary bg-primary text-white"
                        : "border-slate-300 group-hover:border-slate-400"
                    )}
                    style={answers[currentIndex] === idx ? { 
                      borderColor: category.color,
                      backgroundColor: category.color
                    } : {}}
                    >
                      {answers[currentIndex] === idx ? (
                        <CheckCircle2 size={14} />
                      ) : (
                        <Circle size={14} className="opacity-0" />
                      )}
                    </div>
                    <span className={cn(
                      "text-lg",
                      answers[currentIndex] === idx ? "font-semibold text-slate-900" : "text-slate-600"
                    )}>
                      {option}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-slate-200 font-bold text-slate-600 hover:bg-slate-100 disabled:opacity-50 transition-colors"
              >
                <ChevronLeft size={20} />
                Previous
              </button>

              {isLastQuestion ? (
                <button
                  onClick={() => onFinish(answers)}
                  className="px-8 py-3 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all hover:scale-[1.02] active:scale-[0.98]"
                  style={{ 
                    backgroundColor: category.color,
                    boxShadow: category.color ? `0 10px 15px -3px ${category.color}40` : undefined
                  }}
                >
                  Submit Quiz
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="flex items-center gap-2 px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors"
                >
                  Next Question
                  <ChevronRight size={20} />
                </button>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
