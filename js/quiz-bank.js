// Module xử lý Ngân hàng câu hỏi Quiz (Quick-Verify-Quiz — Tuần 3)
// Cung cấp API thống nhất cho Toàn ghép trực tiếp vào bảng Quiz.
(function (global) {
  "use strict";

  function shuffleArray(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  async function loadQuizBank() {
    if (typeof fetch === "function" && window.location.protocol !== "file:") {
      try {
        const res = await fetch("data/quiz-questions-40.json");
        if (res.ok) return await res.json();
      } catch (_) {
        // Fallback sang window.QUIZ_DATA_40 bên dưới
      }
    }
    if (global.QUIZ_DATA_40) {
      return global.QUIZ_DATA_40;
    }
    throw new Error("Không tải được bộ dữ liệu câu hỏi quiz-questions-40.");
  }

  function getBankStats(bank) {
    const questions = (bank && bank.questions) || [];
    const easy = questions.filter((q) => q.difficulty === "easy").length;
    const medium = questions.filter((q) => q.difficulty === "medium").length;
    const hard = questions.filter((q) => q.difficulty === "hard").length;
    return {
      total: questions.length,
      easy,
      medium,
      hard,
      ratioText: `Dễ ${easy} (${Math.round((easy / questions.length) * 100)}%) · Vận dụng ${medium} (${Math.round((medium / questions.length) * 100)}%) · Khó ${hard} (${Math.round((hard / questions.length) * 100)}%)`
    };
  }

  // Random câu hỏi trong từng tầng độ khó (60% Dễ - 20% Vận dụng - 20% Khó)
  function generateStratifiedQuiz(bank, totalQuestions = 40) {
    const questions = (bank && bank.questions) || [];
    const easyPool = shuffleArray(questions.filter((q) => q.difficulty === "easy"));
    const mediumPool = shuffleArray(questions.filter((q) => q.difficulty === "medium"));
    const hardPool = shuffleArray(questions.filter((q) => q.difficulty === "hard"));

    const easyCount = Math.round(totalQuestions * 0.6);
    const mediumCount = Math.round(totalQuestions * 0.2);
    const hardCount = Math.max(0, totalQuestions - easyCount - mediumCount);

    return [
      ...easyPool.slice(0, easyCount),
      ...mediumPool.slice(0, mediumCount),
      ...hardPool.slice(0, hardCount)
    ];
  }

  global.QVQQuizBank = {
    loadQuizBank,
    getBankStats,
    generateStratifiedQuiz
  };
})(window);
