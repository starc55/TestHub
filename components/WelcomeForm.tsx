
import React, { useState } from 'react';
import { PRONOUN_QUESTIONS } from '../constants';
import { audioService } from '../services/audioService';

interface WelcomeFormProps {
  onStart: (name: string) => void;
}

const WelcomeForm: React.FC<WelcomeFormProps> = ({ onStart }) => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 3) {
      setError('Iltimos, kamida 3 ta harf kiriting.');
      return;
    }
    audioService.play('click');
    onStart(name.trim());
  };

  return (
    <div className="p-8 sm:p-12">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-black text-slate-800">Xush kelibsiz!</h2>
        <p className="text-slate-500 mt-2">Bilimingizni sinashga tayyormisiz?</p>
      </div>

      <div className="mb-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center flex-shrink-0">
            <i className="fas fa-list-check"></i>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 text-sm">Savollar soni</h4>
            <p className="text-xs text-slate-500 mt-1">{PRONOUN_QUESTIONS.length} ta (20 ta grammatika, 10 ta lug'at)</p>
          </div>
        </div>
        
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 ring-2 ring-rose-500/20">
          <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center flex-shrink-0">
            <i className="fas fa-clock"></i>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 text-sm">Vaqt chegarasi</h4>
            <p className="text-xs text-rose-600 font-bold mt-1">40 daqiqa (Avtomatik yakunlanadi)</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
            <i className="fas fa-paper-plane"></i>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 text-sm">Natija yuborish</h4>
            <p className="text-xs text-slate-500 mt-1">Tugagandan so'ng natija avtomatik ravishda o'qituvchiga yuboriladi.</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0">
            <i className="fas fa-keyboard"></i>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 text-sm">Javob turi</h4>
            <p className="text-xs text-slate-500 mt-1">Tanlovli va yozma savollar mavjud.</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="relative group">
          <label htmlFor="student-name" className="block text-sm font-bold text-slate-500 mb-2 uppercase tracking-widest ml-1">
            Ism va Familiyangiz
          </label>
          <div className="relative">
             <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-violet-500 transition-colors">
                <i className="fas fa-user"></i>
             </span>
             <input
              id="student-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              placeholder="Masalan: Aziz Rahimov"
              className={`w-full pl-12 pr-5 py-5 rounded-2xl border-2 transition-all duration-300 text-lg font-medium outline-none ${
                error 
                ? 'border-red-300 bg-red-50 text-red-700' 
                : 'border-slate-100 bg-slate-50 text-slate-800 focus:ring-8 focus:ring-violet-500/10 focus:border-violet-500 focus:bg-white'
              }`}
              autoFocus
            />
          </div>
          {error && <p className="mt-2 text-sm text-red-500 flex items-center gap-1 font-bold animate-shake">
            <i className="fas fa-exclamation-circle"></i> {error}
          </p>}
        </div>

        <button
          type="submit"
          className="group w-full bg-slate-900 hover:bg-slate-800 text-white font-black py-5 rounded-2xl shadow-xl shadow-slate-200 transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-3 text-lg uppercase tracking-widest"
        >
          Testni boshlash 
          <i className="fas fa-chevron-right text-xs group-hover:translate-x-1 transition-transform"></i>
        </button>
      </form>
      
      <div className="mt-8 flex items-center justify-center gap-3 text-slate-400">
        <div className="h-px w-8 bg-slate-200"></div>
        <span className="text-[10px] font-bold uppercase tracking-widest">A2 Level English</span>
        <div className="h-px w-8 bg-slate-200"></div>
      </div>
    </div>
  );
};

export default WelcomeForm;
