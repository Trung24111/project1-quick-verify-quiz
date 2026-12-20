// Trang Bảng Quiz kiểu Azota + Giám sát Anti-cheat thật + Chấm điểm & Lưu kết quả cho Giảng viên
(function () {
  "use strict";

  const MAX_VIOLATIONS = 3;
  const DURATION_MINUTES = 45;
  const PENALTY_PER_WRONG = 0.25;

  // Các biến lưu trạng thái của phiên làm bài hiện tại
  let quizQuestions = [];
  let currentIndex = 0;
  let answers = {}; // Dạng { questionId: "A" | "B" | "C" | "D" }
  let flaggedIds = new Set(); // Danh sách ID câu đánh dấu xem lại
  let violations = []; // Danh sách mốc vi phạm Anti-cheat
  let endTimestamp = 0;
  let timerId = null;
  let isFinished = false;
  let lastBlurTime = 0;

  function $(id) {
    return document.getElementById(id);
  }

  // 1. Lấy thông tin sinh viên và bài nộp vừa gửi từ trang submit.html
  const session = window.QVQAuth.getCurrentSession();
  const currentStudent = session && session.user
    ? session.user
    : { studentId: "22110045", fullName: "Nguyễn Minh An" };

  let pendingInfo = null;
  try {
    pendingInfo = JSON.parse(sessionStorage.getItem("qvq_pending_submission") || "null");
  } catch (_) {}

  const assignment = (pendingInfo && pendingInfo.assignment) || window.QVQStore.getAssignments()[0];
  const submittedFileName = (pendingInfo && pendingInfo.fileMeta && pendingInfo.fileMeta.fileName) || "22110045_Baitap_Tuan2.zip";

  // 2. Cập nhật đồng hồ đếm ngược theo mốc thời gian thực (endTimestamp - Date.now)
  function updateTimer() {
    if (isFinished) return;
    const remainingMs = Math.max(0, endTimestamp - Date.now());
    const totalSeconds = Math.floor(remainingMs / 1000);
    const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const secs = String(totalSeconds % 60).padStart(2, "0");

    const timerEl = $("quiz-timer");
    timerEl.textContent = `${mins}:${secs}`;
    // Còn dưới 5 phút (300 giây) thì đổi sang màu đỏ cảnh báo
    timerEl.classList.toggle("is-urgent", totalSeconds <= 300);

    if (totalSeconds === 0) {
      finishQuiz("Hết thời gian 45 phút — Hệ thống tự động thu bài.");
    }
  }

  // 3. Hiển thị câu hỏi hiện tại và 4 đáp án A, B, C, D
  function renderCurrentQuestion() {
    const q = quizQuestions[currentIndex];
    if (!q) return;

    $("q-index-badge").textContent = `Câu ${currentIndex + 1} / ${quizQuestions.length}`;
    $("q-cat-badge").textContent = q.category;

    const diffBadge = $("q-diff-badge");
    diffBadge.textContent = q.difficultyLabel;
    diffBadge.className = "badge " + (
      q.difficulty === "easy" ? "badge-success" : q.difficulty === "medium" ? "badge-warning" : "badge-danger"
    );

    const isFlagged = flaggedIds.has(q.id);
    const flagBtn = $("flag-btn");
    flagBtn.textContent = isFlagged ? "Bỏ đánh dấu xem lại" : "Đánh dấu xem lại";
    flagBtn.className = isFlagged ? "btn btn-warning" : "btn btn-outline";

    $("q-text").textContent = q.question;

    // Vẽ 4 nút đáp án A/B/C/D
    const chosenKey = answers[q.id];
    const optionsEl = $("q-options");
    optionsEl.innerHTML = "";

    Object.entries(q.options).forEach(([key, text]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-item" + (chosenKey === key ? " is-selected" : "");

      const keySpan = document.createElement("span");
      keySpan.className = "option-key";
      keySpan.textContent = key;

      const textSpan = document.createElement("span");
      textSpan.textContent = text;

      btn.appendChild(keySpan);
      btn.appendChild(textSpan);

      btn.addEventListener("click", () => {
        answers[q.id] = key;
        renderCurrentQuestion();
        renderAzotaGrid();
      });

      optionsEl.appendChild(btn);
    });

    $("prev-btn").disabled = currentIndex === 0;
    $("next-btn").disabled = currentIndex === quizQuestions.length - 1;
    $("quiz-progress-text").textContent = `Đã trả lời: ${Object.keys(answers).length} / ${quizQuestions.length} câu`;
  }

  // 4. Vẽ lưới 40 ô câu hỏi kiểu Azota bên phải
  function renderAzotaGrid() {
    const grid = $("azota-grid");
    grid.innerHTML = "";

    quizQuestions.forEach((q, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = String(idx + 1);
      btn.className = "q-num-btn";

      if (flaggedIds.has(q.id)) {
        btn.classList.add("is-flagged");
      } else if (answers[q.id]) {
        btn.classList.add("is-answered");
      }
      if (idx === currentIndex) {
        btn.classList.add("is-current");
      }

      btn.addEventListener("click", () => {
        currentIndex = idx;
        renderCurrentQuestion();
        renderAzotaGrid();
      });

      grid.appendChild(btn);
    });
  }

  // 5. Ghi nhận vi phạm Anti-cheat, mở Modal cảnh báo và thu bài nếu đủ 3/3 lần
  function recordViolation(reason, countAsStrike) {
    if (isFinished) return;
    const timeStr = new Date().toLocaleTimeString("vi-VN");
    const banner = $("anticheat-banner");
    banner.textContent = `[Cảnh báo Anti-cheat lúc ${timeStr}] ${reason}`;
    banner.style.display = "block";

    if (!countAsStrike) return;

    violations.push(`${timeStr} — ${reason}`);
    const count = violations.length;

    const badge = $("anticheat-badge");
    badge.textContent = `Anti-cheat: Cảnh báo · Vi phạm ${count}/${MAX_VIOLATIONS}`;
    badge.className = "badge " + (count < MAX_VIOLATIONS ? "badge-warning" : "badge-danger");

    if (count >= MAX_VIOLATIONS) {
      $("cheat-modal").classList.remove("is-open");
      finishQuiz("Vượt quá 3 lần rời màn hình — Hệ thống tự động thu bài.");
      return;
    }

    // Mở Modal cảnh báo lần 1/3 hoặc 2/3
    $("modal-violation-badge").textContent = `CẢNH BÁO VI PHẠM ANTI-CHEAT · LẦN ${count} / ${MAX_VIOLATIONS}`;
    $("modal-log-list").innerHTML = violations.map((v) => `<div class="mono">• ${v}</div>`).join("");
    $("cheat-modal").classList.add("is-open");
  }

  // 6. Chấm điểm, lưu kết quả vào QVQStore (để Giảng viên xem được ngay) và hiện màn Kết quả
  function finishQuiz(reasonNote) {
    if (isFinished) return;
    isFinished = true;
    clearInterval(timerId);
    $("cheat-modal").classList.remove("is-open");

    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    const tiers = {
      easy: { ok: 0, total: 0 },
      medium: { ok: 0, total: 0 },
      hard: { ok: 0, total: 0 }
    };

    quizQuestions.forEach((q) => {
      tiers[q.difficulty].total += 1;
      const picked = answers[q.id];
      if (!picked) {
        unanswered += 1;
      } else if (picked === q.correctAnswer) {
        correct += 1;
        tiers[q.difficulty].ok += 1;
      } else {
        wrong += 1;
      }
    });

    const totalPenalty = Number(((wrong + unanswered) * PENALTY_PER_WRONG).toFixed(2));
    const verifiedScore = Math.max(0, Number((10 - totalPenalty).toFixed(2)));
    const tierSummary = `Dễ ${tiers.easy.ok}/${tiers.easy.total} · Vận dụng ${tiers.medium.ok}/${tiers.medium.total} · Khó ${tiers.hard.ok}/${tiers.hard.total}`;

    // Lưu vào kho chung localStorage để trang lecturer.html hiển thị ngay lập tức
    window.QVQStore.addSubmission({
      id: "SUB-" + Date.now(),
      assignmentId: assignment.id,
      subjectCode: assignment.subjectCode,
      studentId: currentStudent.studentId,
      studentName: currentStudent.fullName,
      fileName: submittedFileName,
      correctCount: correct,
      totalQuestions: quizQuestions.length,
      totalPenalty,
      verifiedScore,
      tierSummary,
      violations: violations.slice(),
      submittedAt: new Date().toLocaleString("vi-VN")
    });

    // Chuyển sang màn hình Kết quả
    $("quiz-active-view").style.display = "none";
    $("quiz-result-view").style.display = "block";

    const vCount = violations.length;
    const statusBadge = $("result-status-badge");
    if (vCount === 0) {
      statusBadge.textContent = "Xác thực hợp lệ (0 vi phạm)";
      statusBadge.className = "badge badge-success";
    } else if (vCount < MAX_VIOLATIONS) {
      statusBadge.textContent = `Cần lưu ý (${vCount}/${MAX_VIOLATIONS} cảnh báo Anti-cheat)`;
      statusBadge.className = "badge badge-warning";
    } else {
      statusBadge.textContent = `Cờ vi phạm cao (${vCount}/${MAX_VIOLATIONS} lần rời màn hình)`;
      statusBadge.className = "badge badge-danger";
      $("result-title").textContent = "Bài làm đã bị thu tự động do vi phạm Anti-cheat";
    }

    $("result-stats").innerHTML = `
      <div class="stat-box"><div>Số câu đúng</div><div class="stat-box__val" style="color:var(--success);">${correct} / ${quizQuestions.length}</div></div>
      <div class="stat-box"><div>Sai / Bỏ trống</div><div class="stat-box__val" style="color:var(--danger);">${wrong + unanswered}</div></div>
      <div class="stat-box"><div>Tổng điểm bị trừ</div><div class="stat-box__val" style="color:var(--danger);">-${totalPenalty.toFixed(2)}đ</div></div>
      <div class="stat-box"><div>Điểm xác thực (thang 10)</div><div class="stat-box__val" style="color:var(--primary);">${verifiedScore.toFixed(2)}đ</div></div>
    `;

    $("result-tier-box").textContent = `Phân tích theo tầng: ${tierSummary}. (${reasonNote})`;

    const logBox = $("result-log-box");
    if (vCount === 0) {
      logBox.innerHTML = `<div class="alert alert-info">Nhật ký Anti-cheat: Không phát hiện chuyển tab, mất tiêu điểm hay sao chép bất thường.</div>`;
    } else {
      const items = violations.map((v) => `<li class="mono" style="font-size:12.5px;">${v}</li>`).join("");
      logBox.innerHTML = `
        <div class="alert ${vCount >= MAX_VIOLATIONS ? "alert-danger" : "alert-warning"}">
          <strong>Nhật ký Anti-cheat gửi Giảng viên (${vCount} sự kiện):</strong>
          <ul style="margin:6px 0 0 18px;">${items}</ul>
        </div>
      `;
    }
  }

  // 7. Gắn các bộ lắng nghe Anti-cheat (Desktop & Mobile)
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && !isFinished) {
      lastBlurTime = Date.now();
      recordViolation("Phát hiện chuyển tab hoặc thu nhỏ trình duyệt.", true);
    }
  });

  window.addEventListener("blur", () => {
    // Tránh đếm trùng nếu vừa xảy ra visibilitychange trong 800ms
    if (!isFinished && Date.now() - lastBlurTime > 800) {
      lastBlurTime = Date.now();
      recordViolation("Cửa sổ làm bài bị mất tiêu điểm (blur).", true);
    }
  });

  $("question-card").addEventListener("contextmenu", (e) => {
    if (!isFinished) {
      e.preventDefault();
      recordViolation("Đã chặn thao tác chuột phải trên vùng câu hỏi.", false);
    }
  });

  document.addEventListener("copy", (e) => {
    if (!isFinished) {
      e.preventDefault();
      recordViolation("Đã chặn sao chép nội dung câu hỏi.", false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (isFinished) return;
    const keyUpper = e.key.toUpperCase();
    const isBlocked =
      e.key === "F12" ||
      (e.ctrlKey && e.shiftKey && ["I", "J", "C"].includes(keyUpper)) ||
      (e.ctrlKey && ["U", "P", "C"].includes(keyUpper));
    if (isBlocked) {
      e.preventDefault();
      recordViolation(`Đã chặn phím tắt (${e.key}) trong chế độ Quiz.`, false);
    }
  });

  // 8. Gắn sự kiện các nút điều khiển
  $("prev-btn").addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex -= 1;
      renderCurrentQuestion();
      renderAzotaGrid();
    }
  });

  $("next-btn").addEventListener("click", () => {
    if (currentIndex < quizQuestions.length - 1) {
      currentIndex += 1;
      renderCurrentQuestion();
      renderAzotaGrid();
    }
  });

  $("flag-btn").addEventListener("click", () => {
    const q = quizQuestions[currentIndex];
    if (!q) return;
    if (flaggedIds.has(q.id)) flaggedIds.delete(q.id);
    else flaggedIds.add(q.id);
    renderCurrentQuestion();
    renderAzotaGrid();
  });

  $("test-cheat-btn").addEventListener("click", () => {
    recordViolation("Giả lập chuyển tab để kiểm thử Anti-cheat.", true);
  });

  $("close-cheat-modal-btn").addEventListener("click", () => {
    $("cheat-modal").classList.remove("is-open");
  });

  $("finish-quiz-btn").addEventListener("click", () => {
    finishQuiz("Sinh viên chủ động nộp bài.");
  });

  // 9. Khởi tạo bộ đề 40 câu phân tầng 60-20-20 khi mở trang
  async function startQuiz() {
    const bank = await window.QVQQuizBank.loadQuizBank();
    quizQuestions = window.QVQQuizBank.generateStratifiedQuiz(bank, assignment.totalQuestions || 40);
    endTimestamp = Date.now() + DURATION_MINUTES * 60 * 1000;

    $("quiz-header-sub").textContent = `${assignment.subjectCode} · ${assignment.title} (${quizQuestions.length} câu · 60-20-20)`;
    renderCurrentQuestion();
    renderAzotaGrid();
    updateTimer();
    timerId = setInterval(updateTimer, 1000);
  }

  startQuiz();
})();
