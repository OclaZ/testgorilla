import { Category } from '../types';
import { BookOpen, ChevronRight, GraduationCap } from 'lucide-react';

interface Props {
  categories: Category[];
  onStart: (category: Category) => void;
}

export default function LandingPage({ categories, onStart }: Props) {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <header className="text-center mb-16">
        <div className="inline-flex items-center justify-center p-3 bg-primary/10 text-primary rounded-2xl mb-6">
          <GraduationCap size={32} />
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">
          Professional Certification Platform
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Choose a category to test your knowledge and track your progress through our 
          comprehensive certification preparation modules.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onStart(category)}
            className="group flex flex-col text-left bg-white p-6 rounded-xl border border-slate-200 shadow-subtle hover:border-primary/40 hover:shadow-lg transition-all duration-300"
            style={{ 
              borderColor: category.color ? `${category.color}20` : undefined,
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <div 
                className="p-2 bg-slate-50 text-slate-600 rounded-lg group-hover:bg-primary/10 group-hover:text-primary transition-colors"
                style={{ 
                  backgroundColor: category.color ? `${category.color}10` : undefined,
                  color: category.color || undefined
                }}
              >
                <BookOpen size={20} />
              </div>
              <span className="text-xs font-semibold px-2 py-1 bg-slate-100 text-slate-600 rounded-full">
                {category.questions.length} Questions
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors"
               style={{ color: category.color }}
            >
              {category.name}
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
              {category.description}
            </p>
            <div className="flex items-center text-primary font-semibold text-sm">
              Start Quiz
              <ChevronRight size={16} className="ml-1 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
