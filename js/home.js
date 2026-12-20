// Trang chủ Sinh viên: Hiển thị lời chào, lọc bài tập và chuyển sang trang Nộp bài (submit.html)
(function () {
  "use strict";

  const searchInput = document.getElementById("search-input");
  const subjectFilter = document.getElementById("subject-filter");
  const lecturerFilter = document.getElementById("lecturer-filter");
  const assignmentListEl = document.getElementById("assignment-list");
  const greetingEl = document.getElementById("student-greeting");
  const logoutBtn = document.getElementById("logout-btn");

  // 1. Lấy thông tin sinh viên đang đăng nhập (nếu mở trực tiếp thì dùng tài khoản demo)
  const session = window.QVQAuth.getCurrentSession();
  const currentStudent = session && session.user
    ? session.user
    : { studentId: "22110045", fullName: "Nguyễn Minh An" };

  greetingEl.textContent = `${currentStudent.fullName} (${currentStudent.studentId})`;

  // 2. Lấy danh sách bài tập và các bài sinh viên này đã hoàn thành từ QVQStore
  const assignments = window.QVQStore.getAssignments();
  const submissions = window.QVQStore.getSubmissions();

  // 3. Tự động điền các lựa chọn Môn học và Giảng viên vào 2 ô dropdown
  function populateFilterDropdowns() {
    const subjects = [];
    const lecturers = [];

    assignments.forEach((item) => {
      if (!subjects.some((s) => s.code === item.subjectCode)) {
        subjects.push({ code: item.subjectCode, name: item.subjectName });
      }
      if (!lecturers.includes(item.lecturer)) {
        lecturers.push(item.lecturer);
      }
    });

    subjects.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s.code;
      opt.textContent = `${s.code} — ${s.name}`;
      subjectFilter.appendChild(opt);
    });

    lecturers.forEach((name) => {
      const opt = document.createElement("option");
      opt.value = name;
      opt.textContent = name;
      lecturerFilter.appendChild(opt);
    });
  }

  // 4. Tìm xem sinh viên hiện tại đã nộp bài tập này chưa
  function findMySubmission(assignmentId) {
    return submissions.find(
      (sub) => sub.assignmentId === assignmentId && sub.studentId === currentStudent.studentId
    );
  }

  // 5. Lọc và vẽ danh sách thẻ bài tập ra màn hình
  function renderAssignments() {
    const keyword = searchInput.value.trim().toLowerCase();
    const chosenSubject = subjectFilter.value;
    const chosenLecturer = lecturerFilter.value;

    const filtered = assignments.filter((item) => {
      const matchKeyword =
        !keyword ||
        item.title.toLowerCase().includes(keyword) ||
        item.subjectName.toLowerCase().includes(keyword) ||
        item.subjectCode.toLowerCase().includes(keyword) ||
        item.lecturer.toLowerCase().includes(keyword);

      const matchSubject = chosenSubject === "all" || item.subjectCode === chosenSubject;
      const matchLecturer = chosenLecturer === "all" || item.lecturer === chosenLecturer;
      return matchKeyword && matchSubject && matchLecturer;
    });

    if (filtered.length === 0) {
      assignmentListEl.innerHTML =
        `<div class="alert alert-warning" style="grid-column:1/-1;">Không tìm thấy bài tập phù hợp với từ khóa "${keyword}".</div>`;
      return;
    }

    assignmentListEl.innerHTML = filtered
      .map((item) => {
        const mySub = findMySubmission(item.id);
        const statusBadge = mySub
          ? `<span class="badge badge-success">Đã xác thực · ${mySub.verifiedScore.toFixed(2)}đ</span>`
          : `<span class="badge badge-warning">Chưa nộp bài</span>`;
        const btnClass = mySub ? "btn-outline" : "btn-primary";
        const btnText = mySub ? "Làm lại bản Demo Quiz" : "Nộp bài & Xác thực";

        return `
          <article class="assignment-card">
            <div>
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
                <span class="badge badge-primary">${item.subjectCode}</span>
                ${statusBadge}
              </div>
              <h3 style="font-size:16px; margin-bottom:8px;">${item.title}</h3>
              <div class="assignment-meta">
                <span>Môn học: <strong>${item.subjectName}</strong></span>
                <span>Giảng viên: <strong>${item.lecturer}</strong></span>
                <span>Hạn nộp: ${item.deadline}</span>
                <span>Quiz: ${item.totalQuestions} câu · ${item.durationMinutes} phút</span>
              </div>
            </div>
            <button class="btn ${btnClass} open-submit-btn" type="button" data-id="${item.id}">${btnText}</button>
          </article>
        `;
      })
      .join("");

    // Gắn sự kiện click: lưu bài tập vừa chọn vào sessionStorage rồi chuyển sang submit.html
    assignmentListEl.querySelectorAll(".open-submit-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = assignments.find((a) => a.id === btn.dataset.id);
        if (chosen) {
          sessionStorage.setItem("qvq_selected_assignment", JSON.stringify(chosen));
          window.location.href = "submit.html";
        }
      });
    });
  }

  // 6. Gắn sự kiện cho thanh tìm kiếm, dropdown và nút đăng xuất
  searchInput.addEventListener("input", renderAssignments);
  subjectFilter.addEventListener("change", renderAssignments);
  lecturerFilter.addEventListener("change", renderAssignments);

  logoutBtn.addEventListener("click", () => {
    window.QVQAuth.logout();
    window.location.href = "login.html";
  });

  populateFilterDropdowns();
  renderAssignments();
})();
