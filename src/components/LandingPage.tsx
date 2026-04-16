import { Category } from '../types';
import { BookOpen, ChevronRight, Sparkles, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

interface Props {
  categories: Category[];
  onStart: (category: Category) => void;
}

const CATEGORY_ICONS: Record<string, string> = {
  mlops: '⚙️',
  docker: '🐳',
  fastapi: '⚡',
  numpy: '🔢',
  pandas: '🐼',
  matplotlib: '📊',
  'scikit-learn': '🤖',
  'deep-learning': '🧠',
  nlp: '💬',
  sql: '🗃️',
  etl: '🔄',
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1 },
};

export default function LandingPage({ categories, onStart }: Props) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
      {/* Hero */}
      <header className="text-center mb-20">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-accent-violet/20 text-accent-violet text-sm font-semibold mb-8"
        >
          <Sparkles size={14} />
          <span>Certification Prep Platform</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-5xl md:text-7xl font-black mb-6 tracking-tight"
        >
          <span className="text-white">Master Your </span>
          <span className="gradient-text-warm">Tech Skills</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed"
        >
          Choose a module below to challenge yourself with curated questions across 
          Data Science, ML Engineering, and DevOps.
        </motion.p>
      </header>

      {/* Category Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {categories.map((category) => (
          <motion.button
            key={category.id}
            variants={item}
            onClick={() => onStart(category)}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            whileTap={{ scale: 0.98 }}
            className="group relative flex flex-col text-left p-6 rounded-2xl glass hover:bg-white/[0.07] transition-all duration-300 overflow-hidden"
          >
            {/* Glow effect on hover */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
              style={{
                background: `radial-gradient(circle at 50% 0%, ${category.color || '#8b5cf6'}15 0%, transparent 70%)`,
              }}
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-5">
                <div className="text-3xl">
                  {CATEGORY_ICONS[category.id] || '📚'}
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 bg-white/[0.06] text-white/40 rounded-full uppercase tracking-widest">
                  {category.questions.length} Q
                </span>
              </div>

              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-white transition-colors">
                {category.name}
              </h3>
              <p className="text-white/35 text-sm leading-relaxed mb-6">
                {category.description}
              </p>

              <div className="flex items-center gap-1.5 font-semibold text-sm"
                style={{ color: category.color || '#8b5cf6' }}
              >
                <Zap size={14} />
                <span>Start Challenge</span>
                <ChevronRight size={14} className="transform group-hover:translate-x-1 transition-transform duration-200" />
              </div>
            </div>
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
}
