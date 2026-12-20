// Kho lưu trữ dùng chung cho Bài tập và Kết quả nộp bài (Quick-Verify-Quiz — Tuần 3)
// Giúp trang Sinh viên (home, submit, quiz) và Giảng viên (lecturer) đồng bộ dữ liệu thật qua localStorage.
(function (global) {
  "use strict";

  const ASSIGNMENTS_KEY = "qvq_assignments";
  const SUBMISSIONS_KEY = "qvq_submissions";

  // Danh sách bài tập mặc định ban đầu
  const DEFAULT_ASSIGNMENTS = [
    {
      id: "ASM-WEB101-02",
      subjectCode: "WEB101",
      subjectName: "Lập trình Web Frontend",
      lecturer: "Lý Anh Huy",
      title: "Bài tập Tuần 2: Thiết kế giao diện & DOM",
      deadline: "20/12/2026 · 23:59",
      totalQuestions: 40,
      durationMinutes: 45,
      penaltyPerWrong: 0.25
    },
    {
      id: "ASM-DSA202-02",
      subjectCode: "DSA202",
      subjectName: "Cấu trúc dữ liệu & Giải thuật",
      lecturer: "Trần Minh Tuấn",
      title: "Bài tập 2: Ngăn xếp, Hàng đợi & Cây nhị phân",
      deadline: "22/12/2026 · 23:59",
      totalQuestions: 40,
      durationMinutes: 45,
      penaltyPerWrong: 0.25
    },
    {
      id: "ASM-DBI201-01",
      subjectCode: "DBI201",
      subjectName: "Cơ sở dữ liệu",
      lecturer: "Nguyễn Thu Hà",
      title: "Bài tập 1: Chuẩn hóa ERD & Truy vấn SQL",
      deadline: "18/12/2026 · 23:59",
      totalQuestions: 40,
      durationMinutes: 45,
      penaltyPerWrong: 0.25
    }
  ];

  // Danh sách kết quả mẫu ban đầu để Giảng viên có dữ liệu xem ngay
  const DEFAULT_SUBMISSIONS = [
    {
      id: "SUB-001",
      assignmentId: "ASM-WEB101-02",
      subjectCode: "WEB101",
      studentId: "22110052",
      studentName: "Trần Gia Bảo",
      fileName: "BT2_DOM_TranGiaBao.pdf",
      correctCount: 28,
      totalQuestions: 40,
      totalPenalty: 3.0,
      verifiedScore: 7.0,
      tierSummary: "Dễ 20/24 · Vận dụng 5/8 · Khó 3/8",
      violations: [
        "14:11:04 — Chuyển tab trình duyệt (lần 1)",
        "14:19:41 — Mất tiêu điểm cửa sổ (lần 2)"
      ],
      submittedAt: "16/12/2026 14:25"
    },
    {
      id: "SUB-002",
      assignmentId: "ASM-WEB101-02",
      subjectCode: "WEB101",
      studentId: "22110068",
      studentName: "Lê Hoàng Nam",
      fileName: "NopBai_T2.zip",
      correctCount: 10,
      totalQuestions: 40,
      totalPenalty: 7.5,
      verifiedScore: 2.5,
      tierSummary: "Dễ 8/24 · Vận dụng 2/8 · Khó 0/8",
      violations: [
        "14:16:08 — Chuyển tab trình duyệt (lần 1)",
        "14:18:22 — Mất tiêu điểm cửa sổ (lần 2)",
        "14:21:05 — Rời màn hình lần 3/3 → Tự động thu bài"
      ],
      submittedAt: "16/12/2026 14:21"
    }
  ];

  // Đọc danh sách bài tập (nếu chưa có trong localStorage thì dùng danh sách mặc định)
  function getAssignments() {
    try {
      const saved = localStorage.getItem(ASSIGNMENTS_KEY);
      if (saved) return JSON.parse(saved);
    } catch (_) {}
    localStorage.setItem(ASSIGNMENTS_KEY, JSON.stringify(DEFAULT_ASSIGNMENTS));
    return DEFAULT_ASSIGNMENTS.slice();
  }

  // Thêm bài tập mới (khi Giảng viên tạo bài tập)
  function addAssignment(newItem) {
    const list = getAssignments();
    list.unshift(newItem);
    localStorage.setItem(ASSIGNMENTS_KEY, JSON.stringify(list));
    return list;
  }

  // Đọc danh sách bài đã nộp & điểm Quiz
  function getSubmissions() {
    try {
      const saved = localStorage.getItem(SUBMISSIONS_KEY);
      if (saved) return JSON.parse(saved);
    } catch (_) {}
    localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(DEFAULT_SUBMISSIONS));
    return DEFAULT_SUBMISSIONS.slice();
  }

  // Lưu thêm 1 lượt nộp bài + kết quả Quiz mới của sinh viên
  function addSubmission(record) {
    const list = getSubmissions();
    list.unshift(record);
    localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(list));
    return list;
  }

  global.QVQStore = {
    getAssignments,
    addAssignment,
    getSubmissions,
    addSubmission
  };
})(window);
