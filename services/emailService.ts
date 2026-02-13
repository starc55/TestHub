import { QuizResult } from "../types";
import { EMAIL_CONFIG } from "../constants";

export const sendResultToEmail = async (
  result: QuizResult
): Promise<boolean> => {
  const { FORMSPREE_ID } = EMAIL_CONFIG;

  if (!FORMSPREE_ID || FORMSPREE_ID === "your_id_here") {
    console.warn("Formspree ID sozlanmagan. Natija yuborilmaydi.");
    return false;
  }

  const data = {
    subject: `PRONOUN TEST: ${result.studentName} - Ball: ${result.score}`,
    student_name: result.studentName,
    total_score: `${result.score} / ${result.totalQuestions}`,
    percentage: `${Math.round((result.score / result.totalQuestions) * 100)}%`,
    submission_date: new Date(result.submittedAt).toLocaleString(),
    detailed_answers: result.answers
      .map(
        (a, i) =>
          `${i + 1}. Savol: ${a.questionText}\n` +
          `   O'quvchi javobi: ${a.selectedAnswer}\n` +
          `   To'g'ri javob: ${a.correctAnswer}\n` +
          `   Natija: ${a.isCorrect ? "✅ TO'G'RI" : "❌ XATO"}\n`
      )
      .join("\n"),
  };

  try {
    const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    });

    return response.ok;
  } catch (error) {
    console.error("Email yuborishda xatolik:", error);
    return false;
  }
};
