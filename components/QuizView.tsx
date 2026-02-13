
import React, { useState, useEffect } from 'react';
import { Question } from '../types';
import { audioService } from '../services/audioService';

interface QuizViewProps {
  questions: Question[];
  onFinish: (answers: Record<number, string>) => void;
  onAnswersChange?: (answers: Record<number, string>) => void;
  studentName: string;
  timeLeft: number;
}

const QuizView: React.FC<QuizViewProps> = ({ questions, onFinish, onAnswersChange, studentName, timeLeft }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [textValue, setTextValue] = useState('');
  
  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  useEffect(() => {
    if (currentQuestion.type === 'text') {
      setTextValue(userAnswers[currentQuestion.id] || '');
    }
  }, [currentIndex, currentQuestion.type, userAnswers]);

  const handleSelectAnswer = (answer: string) => {
    audioService.play('select');
    const newAnswers = { ...userAnswers, [currentQuestion.id]: answer };
    setUserAnswers(newAnswers);
    onAnswersChange?.(newAnswers);
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTextValue(val);
    const newAnswers = { ...userAnswers, [currentQuestion.id]: val };
    setUserAnswers(newAnswers);
    onAnswersChange?.(newAnswers);
  };

  const handleTextBlur = () => {
    if (textValue.trim() !== '') {
      audioService.play('click');
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      audioService.play('whoosh');
      setCurrentIndex(prev => prev + 1);
      setTextValue('');
    } else {
      audioService.play('success'); // More definitive sound for finishing the entire quiz
      onFinish(userAnswers);
    }
  };

  const handlePrevious = () => {
    audioService.play('click');
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const isAnswered = !!userAnswers[currentQuestion.id] && userAnswers[currentQuestion.id].trim() !== '';
  const isTimeLow = timeLeft < 60;

  return (
    <div className="flex flex-col min-h-[550px]">
      {/* Header & Progress */}
      <div className="px-8 pt-8 pb-4">
        <div className="flex justify-between items-start mb-4">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-violet-600 uppercase tracking-widest">
              Savol {currentIndex + 1} / {questions.length}
            </span>
            <span className="text-slate-400 text-[10px] font-bold uppercase mt-0.5">{studentName}</span>
          </div>
          
          <div className={`flex flex-col items-end px-4 py-2 rounded-2xl border-2 transition-colors duration-300 ${
            isTimeLow 
            ? 'bg-rose-50 border-rose-200 text-rose-600 animate-pulse' 
            : 'bg-slate-50 border-slate-100 text-slate-700'
          }`}>
            <span className="text-[10px] font-bold uppercase tracking-tighter opacity-70">Qolgan vaqt</span>
            <span className="text-lg font-black tabular-nums leading-none mt-1">
              <i className="fas fa-clock mr-1.5 text-sm"></i>
              {formatTime(timeLeft)}
            </span>
          </div>
        </div>
        
        <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden p-1 relative shadow-inner">
          <div 
            className="h-full bg-gradient-to-r from-violet-600 via-indigo-500 to-fuchsia-500 rounded-full progress-transition animate-shimmer relative"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full blur-[4px] opacity-60 animate-pulse-glow"></div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-[0_0_8px_white]"></div>
          </div>
        </div>
      </div>

      {/* Question Body */}
      <div className="px-8 sm:px-12 py-8 flex-grow">
        <div className="mb-10 min-h-[80px]">
          <div className="inline-block px-3 py-1 bg-violet-100 text-violet-600 text-[10px] font-bold rounded-md uppercase mb-3 tracking-widest">
            {currentQuestion.id <= 20 ? 'Grammatika' : 'Lug\'at boyligi'}
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800 leading-tight">
            {currentQuestion.text}
          </h2>
        </div>

        {currentQuestion.type === 'mcq' ? (
          <div className="grid grid-cols-1 gap-4">
            {currentQuestion.options?.map((option, idx) => {
              const isSelected = userAnswers[currentQuestion.id] === option;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelectAnswer(option)}
                  className={`group flex items-center p-5 rounded-2xl border-2 transition-all duration-300 text-left outline-none transform relative overflow-hidden ${
                    isSelected 
                    ? 'border-violet-600 bg-violet-50 text-violet-900 ring-4 ring-violet-500/20 shadow-lg scale-[1.02] z-10' 
                    : 'border-slate-100 hover:border-violet-300 bg-white text-slate-700 shadow-sm hover:shadow-md hover:-translate-y-1'
                  }`}
                >
                  <div className={`w-11 h-11 flex-shrink-0 rounded-xl flex items-center justify-center mr-5 font-bold text-lg transition-all duration-300 ${
                    isSelected 
                      ? 'bg-violet-600 text-white rotate-12 scale-110 shadow-md shadow-violet-300/50' 
                      : 'bg-slate-100 text-slate-400 group-hover:bg-violet-100 group-hover:text-violet-600 group-hover:scale-105'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </div>
                  <span className={`text-lg font-semibold transition-colors duration-300 ${isSelected ? 'text-violet-900' : ''}`}>
                    {option}
                  </span>
                  <div className={`ml-auto flex items-center justify-center transition-all duration-300 ${
                    isSelected ? 'opacity-100 scale-100 translate-x-0' : 'opacity-0 scale-50 translate-x-4'
                  }`}>
                    <div className="flex items-center gap-2 bg-violet-600 text-white px-3 py-1.5 rounded-full shadow-sm ring-2 ring-violet-200">
                      <i className="fas fa-check text-[10px]"></i>
                      <span className="text-[10px] font-black uppercase tracking-tighter">Tanlandi</span>
                    </div>
                  </div>
                  {isSelected && <div className="absolute top-0 left-0 w-1.5 h-full bg-violet-600"></div>}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-4">
            <label className="block text-sm font-bold text-slate-500 mb-3 uppercase tracking-widest">Javobingizni yozing:</label>
            <input
              type="text"
              value={textValue}
              onChange={handleTextChange}
              onBlur={handleTextBlur}
              placeholder="Shu yerga yozing..."
              className="w-full p-6 rounded-2xl border-2 border-slate-100 bg-white text-xl font-bold text-slate-800 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 transition-all outline-none shadow-sm"
              autoFocus
            />
            <p className="mt-4 text-slate-400 text-sm flex items-center gap-2">
              <i className="fas fa-keyboard"></i> To'g'ri yozilganiga ishonch hosil qiling.
            </p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="px-8 py-6 bg-slate-50 flex items-center justify-between border-t border-slate-100">
        <button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className={`flex items-center gap-2 font-bold px-4 py-2 rounded-xl transition-all ${
            currentIndex === 0 
            ? 'text-slate-300 cursor-not-allowed opacity-50' 
            : 'text-slate-600 hover:bg-slate-200 active:scale-95'
          }`}
        >
          <i className="fas fa-arrow-left text-xs"></i> Orqaga
        </button>
        
        <button
          onClick={handleNext}
          disabled={!isAnswered}
          className={`px-10 py-4 rounded-2xl font-black transition-all duration-300 flex items-center gap-2 shadow-lg ${
            isAnswered 
            ? 'bg-slate-900 text-white hover:scale-105 active:scale-95' 
            : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
          }`}
        >
          {currentIndex === questions.length - 1 ? 'Yakunlash' : 'Keyingisi'}
          <i className="fas fa-arrow-right text-xs"></i>
        </button>
      </div>
    </div>
  );
};

export default QuizView;
