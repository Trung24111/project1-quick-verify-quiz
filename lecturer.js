// Trang Cổng Giảng viên: Xem thống kê, lọc bảng điểm Anti-cheat, xem chi tiết log và tạo bài tập mới
(function () {
  "use strict";

  function $(id) {
    return document.getElementById(id);
  }

  let selectedSubId = null;

  // 1. Hiển thị tên Giảng viên từ phiên đăng nhập (nếu có)
  const session = window.QVQAuth.getCurrentSession();
  const lecturerName = session && session.user && session.user.role === "lecturer"
    ? session.user.fullName
    : "ThS. Lý Anh Huy";
  $("lecturer-name").textContent = lecturerName;

  // 2. Chuyển đổi giữa 3 tab chức năng Giảng viên
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.panel;
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      document.querySelectorAll(".panel").forEach((p) => p.classList.toggle("is-active", p.id === targetId));
    });
  });

  // 3. Vẽ 4 ô thống kê tổng quan ở đầu trang
  function renderKpis() {
    const assignments = window.QVQStore.getAssignments();
    const submissions = window.QVQStore.getSubmissions();
    const cleanCount = submissions.filter((s) => s.violations.length === 0).length;
    const flagCount = submissions.filter((s) => s.violations.length > 0).length;

    $("lecturer-kpis").innerHTML = `
      <div class="stat-box"><div style="font-size:13px; color:var(--text-secondary);">Bài tập đã giao</div><div class="stat-box__val" style="color:var(--primary);">${assignments.length}</div></div>
      <div class="stat-box"><div style="font-size:13px; color:var(--text-secondary);">Lượt nộp đã ghi nhận</div><div class="stat-box__val">${submissions.length}</div></div>
      <div class="stat-box"><div style="font-size:13px; color:var(--text-secondary);">Xác thực hợp lệ (0 vi phạm)</div><div class="stat-box__val" style="color:var(--success);">${cleanCount}</div></div>
      <div class="stat-box"><div style="font-size:13px; color:var(--text-secondary);">Cờ cảnh báo / Vi phạm</div><div class="stat-box__val" style="color:var(--danger);">${flagCount}</div></div>
    `;
  }

  // 4. Hiển thị khung chi tiết nhật ký Anti-cheat của 1 sinh viên được chọn
  function renderLogDetail(sub) {
    const box = $("log-detail-box");
    if (!sub) {
      box.innerHTML = `<p style="font-size:13px; color:var(--text-secondary);">Chưa có dữ liệu bài nộp nào để hiển thị.</p>`;
      return;
    }

    const vCount = sub.violations.length;
    const badgeHtml = vCount >= 3
      ? `<span class="badge badge-danger">Cờ vi phạm cao (${vCount}/3)</span>`
      : vCount > 0
      ? `<span class="badge badge-warning">Cần lưu ý (${vCount}/3)</span>`
      : `<span class="badge badge-success">Hợp lệ (0/3 vi phạm)</span>`;

    const logHtml = vCount === 0
      ? `<div class="alert alert-success" style="margin:12px 0 0;">Không phát hiện hành vi chuyển tab, mất tiêu điểm hay sao chép bất thường.</div>`
      : `<div class="alert ${vCount >= 3 ? "alert-danger" : "alert-warning"}" style="margin:12px 0 0;">
           <strong>Chi tiết các mốc vi phạm (${vCount} lần):</strong>
           <ul style="margin:6px 0 0 18px;">${sub.violations.map((v) => `<li class="mono" style="font-size:12.5px;">${v}</li>`).join("")}</ul>
         </div>`;

    box.innerHTML = `
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px;">
        <div>
          ${badgeHtml}
          <h3 style="font-size:16px; margin-top:6px;">Hồ sơ: ${sub.studentName} (${sub.studentId})</h3>
          <p style="font-size:13px; color:var(--text-secondary);">
            Tệp nộp: <span class="mono">${sub.fileName}</span> · Thời gian: ${sub.submittedAt} · ${sub.tierSummary}
          </p>
        </div>
        <div class="nav-right">
          <button id="btn-retest" class="btn btn-outline" type="button">Yêu cầu làm lại Quiz</button>
          <button id="btn-approve" class="btn btn-success" type="button">Chốt điểm (${sub.verifiedScore.toFixed(2)}đ)</button>
        </div>
      </div>
      ${logHtml}
      <div id="action-msg" class="alert alert-success" style="display:none; margin-top:10px; margin-bottom:0;"></div>
    `;

    $("btn-retest").addEventListener("click", () => {
      const msg = $("action-msg");
      msg.className = "alert alert-warning";
      msg.textContent = `Đã gửi yêu cầu làm lại phiên Quiz cho sinh viên ${sub.studentName} (${sub.studentId}).`;
      msg.style.display = "block";
    });

    $("btn-approve").addEventListener("click", () => {
      const msg = $("action-msg");
      msg.className = "alert alert-success";
      msg.textContent = `Đã chốt điểm xác thực ${sub.verifiedScore.toFixed(2)}đ cho sinh viên ${sub.studentName} (${sub.studentId}).`;
      msg.style.display = "block";
    });
  }

  // 5. Vẽ bảng điểm & trạng thái Anti-cheat
  function renderGradesTable() {
    const filter = $("grade-filter").value;
    const allSubs = window.QVQStore.getSubmissions();
    const list = allSubs.filter((s) => {
      if (filter === "clean") return s.violations.length === 0;
      if (filter === "flagged") return s.violations.length > 0;
      return true;
    });

    const tbody = $("grades-tbody");
    tbody.innerHTML = list
      .map((s) => {
        const vCount = s.violations.length;
        const badge = vCount >= 3
          ? `<span class="badge badge-danger">Vi phạm cao (${vCount}/3)</span>`
          : vCount > 0
          ? `<span class="badge badge-warning">Cần lưu ý (${vCount}/3)</span>`
          : `<span class="badge badge-success">Hợp lệ (0/3)</span>`;

        return `
          <tr>
            <td class="mono">${s.studentId}</td>
            <td><strong>${s.studentName}</strong></td>
            <td><span class="badge badge-primary">${s.subjectCode}</span> <span class="mono" style="font-size:12px;">${s.fileName}</span></td>
            <td>${s.correctCount}/${s.totalQuestions} (-${s.totalPenalty.toFixed(2)}đ)</td>
            <td><strong>${s.verifiedScore.toFixed(2)}đ</strong></td>
            <td>${badge}</td>
            <td><button class="btn btn-outline view-log-btn" type="button" data-id="${s.id}">Xem nhật ký</button></td>
          </tr>
        `;
      })
      .join("");

    tbody.querySelectorAll(".view-log-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedSubId = btn.dataset.id;
        const found = allSubs.find((x) => x.id === selectedSubId);
        renderLogDetail(found);
      });
    });

    const active = list.find((x) => x.id === selectedSubId) || list[0];
    renderLogDetail(active);
  }

  // 6. Vẽ bảng danh sách bài tập đã giao
  function renderAssignmentsTable() {
    const list = window.QVQStore.getAssignments();
    $("assignments-tbody").innerHTML = list
      .map((a) => `
        <tr>
          <td><span class="badge badge-primary">${a.subjectCode}</span></td>
          <td><strong>${a.title}</strong></td>
          <td>${a.lecturer}</td>
          <td>${a.deadline}</td>
          <td>${a.totalQuestions} câu · ${a.durationMinutes} phút (-${a.penaltyPerWrong}đ/câu)</td>
        </tr>
      `)
      .join("");
  }

  // 7. Xử lý form Tạo bài tập mới
  $("create-assignment-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const title = $("new-title").value.trim();
    const [subjectCode, subjectName] = $("new-subject").value.split("|");
    const deadline = $("new-deadline").value.trim();
    const totalQuestions = Number($("new-count").value);
    const penaltyPerWrong = totalQuestions === 50 ? 0.2 : 0.25;

    if (!title || !deadline) return;

    window.QVQStore.addAssignment({
      id: "ASM-" + subjectCode + "-" + Date.now(),
      subjectCode,
      subjectName,
      lecturer: lecturerName.replace(/^ThS\.\s*/i, ""),
      title,
      deadline,
      totalQuestions,
      durationMinutes: 45,
      penaltyPerWrong
    });

    renderKpis();
    renderAssignmentsTable();
    const al = $("create-alert");
    al.textContent = `Đã giao bài tập "${title}" (${subjectCode}) thành công! Mở trang Sinh viên (home.html) sẽ thấy ngay.`;
    al.style.display = "block";
  });

  $("grade-filter").addEventListener("change", renderGradesTable);
  $("logout-btn").addEventListener("click", () => {
    window.QVQAuth.logout();
    window.location.href = "login.html";
  });

  renderKpis();
  renderGradesTable();
  renderAssignmentsTable();
})();
