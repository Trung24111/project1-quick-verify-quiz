// Trang Nộp bài: Kiểm tra tệp hợp lệ, xác nhận cam kết Anti-cheat và chuyển sang quiz.html
(function () {
  "use strict";

  const ALLOWED_EXTENSIONS = [".pdf", ".docx", ".zip", ".html", ".js", ".py"];
  const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

  const fileInput = document.getElementById("file-input");
  const pickFileBtn = document.getElementById("pick-file-btn");
  const mockFileBtn = document.getElementById("mock-file-btn");
  const fileOkBox = document.getElementById("file-ok-box");
  const fileErrBox = document.getElementById("file-err-box");
  const noteInput = document.getElementById("student-note");
  const agreeCheckbox = document.getElementById("agree-rules-checkbox");
  const startQuizBtn = document.getElementById("start-quiz-btn");

  let selectedFileInfo = null;

  // 1. Đọc bài tập sinh viên vừa chọn từ sessionStorage (nếu chưa chọn thì lấy bài đầu tiên)
  function getSelectedAssignment() {
    try {
      const raw = sessionStorage.getItem("qvq_selected_assignment");
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return window.QVQStore.getAssignments()[0];
  }

  const assignment = getSelectedAssignment();
  document.getElementById("submit-subject-badge").textContent = `${assignment.subjectCode} · ${assignment.subjectName}`;
  document.getElementById("submit-title").textContent = assignment.title;
  document.getElementById("submit-meta").textContent = `Giảng viên: ${assignment.lecturer} · Hạn nộp: ${assignment.deadline}`;
  document.getElementById("rule-quiz-info").textContent =
    `${assignment.totalQuestions} câu trắc nghiệm ngắn · Tổng ${assignment.durationMinutes} phút (đếm ngược).`;

  // 2. Bật/tắt nút "Nộp bài & Kích hoạt Quiz" (chỉ mở khi có tệp hợp lệ VÀ đã tick cam kết)
  function updateSubmitButton() {
    const canSubmit = Boolean(selectedFileInfo) && agreeCheckbox.checked;
    startQuizBtn.disabled = !canSubmit;
  }

  // 3. Kiểm tra định dạng và dung lượng tệp bài tập
  function validateAndSetFile(fileName, fileSizeBytes) {
    const lowerName = fileName.toLowerCase();
    const isValidExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    const isValidSize = fileSizeBytes > 0 && fileSizeBytes <= MAX_SIZE_BYTES;

    if (!isValidExt || !isValidSize) {
      selectedFileInfo = null;
      fileOkBox.style.display = "none";
      fileErrBox.textContent = "Tệp không hợp lệ! Chỉ chấp nhận .pdf, .docx, .zip, .html, .js, .py tối đa 10 MB.";
      fileErrBox.style.display = "block";
    } else {
      selectedFileInfo = {
        fileName,
        fileSizeBytes,
        uploadedAt: new Date().toISOString()
      };
      const sizeKb = Math.max(1, Math.round(fileSizeBytes / 1024));
      fileErrBox.style.display = "none";
      fileOkBox.textContent = `✓ Đã chọn tệp: ${fileName} (${sizeKb} KB) — Sẵn sàng nộp.`;
      fileOkBox.style.display = "block";
    }
    updateSubmitButton();
  }

  // 4. Sự kiện chọn tệp từ máy hoặc gắn nhanh tệp mẫu
  pickFileBtn.addEventListener("click", () => fileInput.click());

  fileInput.addEventListener("change", (event) => {
    const file = event.target.files && event.target.files[0];
    if (file) {
      validateAndSetFile(file.name, file.size);
    }
  });

  mockFileBtn.addEventListener("click", () => {
    validateAndSetFile("22110045_Baitap_Tuan2.zip", 428 * 1024);
  });

  agreeCheckbox.addEventListener("change", updateSubmitButton);

  // 5. Lưu thông tin bài nộp tạm và chuyển thẳng sang trang làm Quiz
  startQuizBtn.addEventListener("click", () => {
    if (!selectedFileInfo || !agreeCheckbox.checked) return;

    const pendingSubmission = {
      assignment,
      fileMeta: selectedFileInfo,
      studentNote: noteInput.value.trim(),
      acceptedAntiCheatRules: true
    };
    sessionStorage.setItem("qvq_pending_submission", JSON.stringify(pendingSubmission));
    window.location.href = "quiz.html";
  });
})();
