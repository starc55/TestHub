import React, { useState, useCallback, useEffect, useRef } from "react";
import Layout from "./components/Layout";
import WelcomeForm from "./components/WelcomeForm";
import QuizView from "./components/QuizView";
import ResultView from "./components/ResultView";
import { AppState, QuizResult, Question } from "./types";
import { PRONOUN_QUESTIONS } from "./constants";
import { sendResultToEmail } from "./services/emailService";
import { sendResultToTelegram } from "./services/telegramService";
import { audioService } from "./services/audioService";

const QUIZ_TIME_LIMIT = 40 * 60;
const IDLE_THRESHOLD = 2 * 60 * 1000;

// Fisher-Yates shuffle algorithm
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.WELCOME);
  const [studentName, setStudentName] = useState("");
  const [result, setResult] = useState<QuizResult | null>(null);
  const [timeLeft, setTimeLeft] = useState(QUIZ_TIME_LIMIT);
  const [showIdleWarning, setShowIdleWarning] = useState(false);
  const [currentQuestions, setCurrentQuestions] = useState<Question[]>([]);

  const timerRef = useRef<number | null>(null);
  const userAnswersRef = useRef<Record<number, string>>({});
  const lastActivityRef = useRef<number>(Date.now());
  const idleCheckIntervalRef = useRef<number | null>(null);

  const resetIdleTimer = useCallback(() => {
    lastActivityRef.current = Date.now();
    if (showIdleWarning) {
      setShowIdleWarning(false);
    }
  }, [showIdleWarning]);

  useEffect(() => {
    if (state === AppState.QUIZ) {
      const events = [
        "mousedown",
        "mousemove",
        "keypress",
        "scroll",
        "touchstart",
      ];
      events.forEach((name) => window.addEventListener(name, resetIdleTimer));

      idleCheckIntervalRef.current = window.setInterval(() => {
        const now = Date.now();
        if (
          now - lastActivityRef.current > IDLE_THRESHOLD &&
          !showIdleWarning
        ) {
          setShowIdleWarning(true);
          audioService.play("error");
        }
      }, 5000);

      return () => {
        events.forEach((name) =>
          window.removeEventListener(name, resetIdleTimer)
        );
        if (idleCheckIntervalRef.current)
          clearInterval(idleCheckIntervalRef.current);
      };
    }
  }, [state, resetIdleTimer, showIdleWarning]);

  const finishQuiz = useCallback(
    async (userAnswers: Record<number, string>) => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (idleCheckIntervalRef.current) {
        clearInterval(idleCheckIntervalRef.current);
        idleCheckIntervalRef.current = null;
      }

      let score = 0;
      const answerSummaries = currentQuestions.map((q) => {
        const selected = (userAnswers[q.id] || "").trim();
        const correct = q.correctAnswer.trim();

        const isCorrect = selected.toLowerCase() === correct.toLowerCase();
        if (isCorrect) score++;

        return {
          questionId: q.id,
          questionText: q.text,
          selectedAnswer: selected || "Javob berilmagan",
          correctAnswer: correct,
          isCorrect,
        };
      });

      const finalResult: QuizResult = {
        studentName,
        score,
        totalQuestions: currentQuestions.length,
        answers: answerSummaries,
        submittedAt: new Date().toISOString(),
      };

      setResult(finalResult);
      setState(AppState.SENDING);

      try {
        console.log("Natija yuborilmoqda...", {
          student: finalResult.studentName,
          score: finalResult.score,
        });

        const [emailSuccess, telegramSuccess] = await Promise.all([
          sendResultToEmail(finalResult).catch((err) => {
            console.error("Email yuborish xatosi:", err);
            return false;
          }),
          sendResultToTelegram(finalResult).catch((err) => {
            console.error("Telegram yuborish xatosi:", err);
            return false;
          }),
        ]);

        console.log("Yuborish natijalari →", {
          email: emailSuccess,
          telegram: telegramSuccess,
        });

        if (emailSuccess || telegramSuccess) {
          setState(AppState.SUCCESS);
        } else {
          setState(AppState.ERROR);
        }
      } catch (err) {
        console.error("Yuborish jarayonida umumiy xato:", err);
        setState(AppState.ERROR);
      }
    },
    [studentName, currentQuestions]
  );

  const startQuiz = (name: string) => {
    setStudentName(name);
    setTimeLeft(QUIZ_TIME_LIMIT);
    lastActivityRef.current = Date.now();

    const shuffled = shuffleArray(PRONOUN_QUESTIONS);
    setCurrentQuestions(shuffled);

    setState(AppState.QUIZ);

    timerRef.current = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          finishQuiz(userAnswersRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleAnswersUpdate = (answers: Record<number, string>) => {
    userAnswersRef.current = answers;
  };

  const restart = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (idleCheckIntervalRef.current)
      clearInterval(idleCheckIntervalRef.current);
    setStudentName("");
    setResult(null);
    setShowIdleWarning(false);
    userAnswersRef.current = {};
    setCurrentQuestions([]);
    setState(AppState.WELCOME);
  };

  return (
    <Layout>
      {state === AppState.WELCOME && <WelcomeForm onStart={startQuiz} />}

      {state === AppState.QUIZ && currentQuestions.length > 0 && (
        <>
          <QuizView
            questions={currentQuestions}
            studentName={studentName}
            onFinish={finishQuiz}
            timeLeft={timeLeft}
            onAnswersChange={handleAnswersUpdate}
          />

          {showIdleWarning && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
              <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border-4 border-amber-400 max-w-sm w-full text-center scale-in-center">
                <div className="w-20 h-20 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
                  <i className="fas fa-exclamation-triangle"></i>
                </div>
                <h3 className="text-2xl font-black text-slate-800 mb-3">
                  Hali ham shu yerdamisiz?
                </h3>
                <p className="text-slate-500 font-medium mb-8">
                  Harakat qilmasangiz vaqt tugashi yoki natijangiz saqlanmasligi
                  mumkin. Testni davom ettiring!
                </p>
                <button
                  onClick={resetIdleTimer}
                  className="w-full bg-violet-600 hover:bg-violet-700 text-white font-black py-4 rounded-2xl shadow-lg transition-all active:scale-95 uppercase tracking-widest text-sm"
                >
                  Davom etish
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {(state === AppState.SENDING ||
        state === AppState.SUCCESS ||
        state === AppState.ERROR) &&
        result && (
          <ResultView result={result} appState={state} onRestart={restart} />
        )}
    </Layout>
  );
};

export default App;
