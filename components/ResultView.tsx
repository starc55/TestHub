
import React, { useEffect } from 'react';
import { QuizResult, AppState } from '../types';
import { audioService } from '../services/audioService';

interface ResultViewProps {
  result: QuizResult;
  appState: AppState;
  onRestart: () => void;
}

const ResultView: React.FC<ResultViewProps> = ({ result, appState, onRestart }) => {
  const percentage = Math.round((result.score / result.totalQuestions) * 100);
  
  useEffect(() => {
    if (appState === AppState.SUCCESS) {
      audioService.play('success');
    } else if (appState === AppState.ERROR) {
      audioService.play('error');
    }
  }, [appState]);

  let statusIcon = "fa-trophy";
  let statusColor = "text-emerald-500";
  let statusText = "Ajoyib natija!";
  let bgColor = "bg-emerald-50";
  let ringColor = "ring-emerald-500/20";

  if (percentage < 50) {
    statusIcon = "fa-medal";
    statusColor = "text-rose-500";
    statusText = "Yana harakat qiling!";
    bgColor = "bg-rose-50";
    ringColor = "ring-rose-500/20";
  } else if (percentage < 80) {
    statusIcon = "fa-award";
    statusColor = "text-amber-500";
    statusText = "Yaxshi ko'rsatkich!";
    bgColor = "bg-amber-50";
    ringColor = "ring-amber-500/20";
  }

  const handleRestartClick = () => {
    audioService.play('click');
    onRestart();
  };

  return (
    <div className="p-8 sm:p-12">
      <div className={`rounded-[2.5rem] p-10 mb-8 text-center ring-8 ${ringColor} ${bgColor} transition-all duration-500`}>
        <div className={`text-6xl mb-6 drop-shadow-lg ${statusColor}`}>
          <i className={`fas ${statusIcon}`}></i>
        </div>
        <h2 className={`text-3xl font-black mb-2 ${statusColor}`}>{statusText}</h2>
        <p className="text-slate-600 font-bold mb-6">{result.studentName}</p>
        
        <div className="flex items-center justify-center">
          <div className="relative">
            <svg className="w-32 h-32 transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="58"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                className="text-slate-200"
              />
              <circle
                cx="64"
                cy="64"
                r="58"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                strokeDasharray={364.4}
                strokeDashoffset={364.4 - (364.4 * percentage) / 100}
                strokeLinecap="round"
                className={`${statusColor} transition-all duration-1000 ease-out`}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-slate-800">{result.score}</span>
              <span className="text-xs font-bold text-slate-400 uppercase">Ball</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-8 p-8 rounded-3xl border-2 border-slate-100 bg-white flex flex-col items-center text-center gap-6 min-h-[160px] justify-center">
        {appState === AppState.SENDING ? (
          <div className="flex flex-col items-center gap-6">
            <div className="flex gap-3">
              <div className="w-4 h-4 bg-violet-600 rounded-full animate-dot shadow-[0_0_10px_rgba(139,92,246,0.3)]"></div>
              <div className="w-4 h-4 bg-violet-600 rounded-full animate-dot delay-200 shadow-[0_0_10px_rgba(139,92,246,0.3)]"></div>
              <div className="w-4 h-4 bg-violet-600 rounded-full animate-dot delay-400 shadow-[0_0_10px_rgba(139,92,246,0.3)]"></div>
            </div>
            <div className="flex flex-col items-center gap-1">
              <p className="text-slate-800 font-black tracking-widest text-sm animate-pulse">HISOBOT YUBORILMOQDA</p>
              <p className="text-slate-400 text-[10px] uppercase font-bold">O'qituvchiga bog'lanilmoqda...</p>
            </div>
          </div>
        ) : appState === AppState.SUCCESS ? (
          <>
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-2xl shadow-inner">
              <i className="fas fa-paper-plane animate-bounce"></i>
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-800">Jo'natildi!</h3>
              <p className="text-sm text-slate-500 mt-1">Natijangiz o'qituvchingizga xavfsiz yetkazildi.</p>
            </div>
          </>
        ) : (
          <>
            <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center text-2xl">
              <i className="fas fa-exclamation-triangle"></i>
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-800">Xatolik!</h3>
              <p className="text-sm text-slate-500 mt-1">Internetni tekshiring va ekranni skrinshot qiling.</p>
            </div>
          </>
        )}
      </div>

      <button
        onClick={handleRestartClick}
        className="w-full bg-slate-900 text-white font-black py-5 rounded-2xl shadow-xl transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-3 uppercase tracking-widest text-sm"
      >
        <i className="fas fa-undo"></i> Qayta urinish
      </button>
    </div>
  );
};

export default ResultView;
