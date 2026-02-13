import { QuizResult } from "../types";
import { TELEGRAM_CONFIG } from "../constants";

export const sendResultToTelegram = async (
  result: QuizResult
): Promise<boolean> => {
  const { BOT_TOKEN, CHAT_ID } = TELEGRAM_CONFIG;

  if (!BOT_TOKEN) {
    console.error("BOT_TOKEN topilmadi!");
    return false;
  }

  if (!CHAT_ID) {
    console.error("CHAT_ID topilmadi!");
    return false;
  }

  console.log("Telegram yuborish boshlandi...", {
    student: result.studentName,
    score: result.score,
  });

  const percentage =
    result.totalQuestions > 0
      ? Math.round((result.score / result.totalQuestions) * 100)
      : 0;

  const escapeMdV2 = (text: string): string => {
    return text.replace(/([_*[\]()~`>#+-=|{}.!\\])/g, "\\$1");
  };

  const detailedAnswers = result.answers
    .map((a, i) => {
      const qText = escapeMdV2(a.questionText);
      const selected = escapeMdV2(a.selectedAnswer || "—");
      const correct = escapeMdV2(a.correctAnswer);
      const status = a.isCorrect ? "✅ *TO‘G‘RI*" : "❌ *XATO*";

      return (
        `${i + 1}\\. ${qText}\n` +
        `   O‘quvchi javobi: ${selected}\n` +
        `   To‘g‘ri javob: ${correct}\n` +
        `   Natija: ${status}\n`
      );
    })
    .join("\n");

  const message = `
📚 *Yangi Test Natijasi*
───────────────────────────────
👤 *O‘quvchi*: ${escapeMdV2(result.studentName || "Noma'lum")}
🏆 *Ball*: ${result.score} / ${result.totalQuestions} \\(${percentage}%\\)
📅 *Vaqt*: ${escapeMdV2(new Date(result.submittedAt).toLocaleString("uz-UZ"))}

📝 *Batafsil javoblar:*
${detailedAnswers}
───────────────────────────────
`.trim();

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message,
          parse_mode: "MarkdownV2",
        }),
      }
    );

    const responseData = await response.json();

    if (response.ok) {
      console.log("Muvaffaqiyat! Telegramga yuborildi ✓");
      console.log("Javob:", responseData);
      return true;
    } else {
      console.error("Telegram API xatosi:");
      console.error("Status:", response.status);
      console.error("Xato ma'lumoti:", responseData);
      return false;
    }
  } catch (error) {
    console.error("Fetch xatosi:", error);
    return false;
  }
};
