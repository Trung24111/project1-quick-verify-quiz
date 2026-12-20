(function () {
  "use strict";

  let activeRole = "student";
  let lockTimerId = null;

  function $(id) {
    return document.getElementById(id);
  }

  function setAlert(type, message) {
    const el = $("login-alert");
    if (!message) {
      el.style.display = "none";
      return;
    }
    el.className = "alert alert-" + type;
    el.textContent = message;
    el.style.display = "block";
  }

  function updateRoleUI(role) {
    activeRole = role;
    document.querySelectorAll(".role-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.role === role);
    });
    const label = $("login-id-label");
    const input = $("login-identifier");
    if (role === "lecturer") {
      label.textContent = "Email hoặc Mã giảng viên";
      input.placeholder = "VD: huy.la@fit.hcmute.edu.vn hoặc GV001";
    } else {
      label.textContent = "Email hoặc Mã số sinh viên";
      input.placeholder = "VD: 22110045@student.hcmute.edu.vn hoặc 22110045";
    }
  }

  function startLockCountdown() {
    if (lockTimerId) clearInterval(lockTimerId);
    const submitBtn = $("login-submit-btn");

    function tick() {
      const sec = window.QVQAuth.getRemainingLockSeconds();
      if (sec > 0) {
        submitBtn.disabled = true;
        submitBtn.textContent = `Tạm khóa (${sec}s)`;
        setAlert("warning", `Nhập sai quá 5 lần liên tiếp. Vui lòng thử lại sau ${sec} giây.`);
      } else {
        clearInterval(lockTimerId);
        lockTimerId = null;
        submitBtn.disabled = false;
        submitBtn.textContent = "Đăng Nhập";
        setAlert(null, "");
      }
    }

    tick();
    lockTimerId = setInterval(tick, 1000);
  }

  async function renderQuizBankPreview() {
    const statsEl = $("bank-stats");
    const listEl = $("bank-list");
    try {
      const bank = await window.QVQQuizBank.loadQuizBank();
      const stats = window.QVQQuizBank.getBankStats(bank);
      const sample = window.QVQQuizBank.generateStratifiedQuiz(bank, 40);
      statsEl.textContent = `Tổng ${stats.total} câu · ${stats.ratioText} (đã xáo trộn ngẫu nhiên theo tầng).`;

      listEl.innerHTML = sample
        .slice(0, 8)
        .map((q, idx) => {
          const badgeClass =
            q.difficulty === "easy" ? "badge-success" : q.difficulty === "medium" ? "badge-warning" : "badge-danger";
          return `
            <div class="bank-item">
              <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:4px;">
                <strong>Câu ${idx + 1} (${q.category})</strong>
                <span class="badge ${badgeClass}">${q.difficultyLabel}</span>
              </div>
              <div class="bank-item-q"></div>
            </div>
          `;
        })
        .join("");

      listEl.querySelectorAll(".bank-item-q").forEach((node, idx) => {
        node.textContent = sample[idx].question;
      });
    } catch (err) {
      statsEl.textContent = err.message;
    }
  }

  function showAuthenticatedView(session) {
    $("auth-card").classList.add("is-wide");
    $("login-view").style.display = "none";
    $("session-view").style.display = "block";

    const u = session.user;
    const roleLabel = u.role === "lecturer" ? "Giảng viên" : "Sinh viên";
    $("session-role-badge").textContent = `Đã xác thực · ${roleLabel}`;
    const portalLink = $("enter-portal-link");
    if (portalLink) {
      portalLink.href = u.role === "lecturer" ? "lecturer.html" : "home.html";
      portalLink.textContent = u.role === "lecturer" ? "Vào Cổng Giảng viên" : "Vào Trang chủ Sinh viên";
    }
    $("session-user-info").innerHTML = `
      <div><strong>Họ tên:</strong> ${u.fullName}</div>
      <div><strong>Mã định danh:</strong> <span class="mono">${u.studentId}</span> (${u.className})</div>
      <div><strong>Email:</strong> <span class="mono">${u.email}</span></div>
      <div><strong>Session Token:</strong> <span class="mono">${session.sessionToken}</span></div>
    `;
    renderQuizBankPreview();
  }

  function showLoginView() {
    $("auth-card").classList.remove("is-wide");
    $("session-view").style.display = "none";
    $("login-view").style.display = "block";
  }

  // Event listeners
  document.querySelectorAll(".role-btn").forEach((btn) => {
    btn.addEventListener("click", () => updateRoleUI(btn.dataset.role));
  });

  $("fill-student-btn").addEventListener("click", () => {
    updateRoleUI("student");
    $("login-identifier").value = "22110045@student.hcmute.edu.vn";
    $("login-password").value = "sv123456";
    setAlert(null, "");
  });

  $("fill-lecturer-btn").addEventListener("click", () => {
    updateRoleUI("lecturer");
    $("login-identifier").value = "huy.la@fit.hcmute.edu.vn";
    $("login-password").value = "gv123456";
    setAlert(null, "");
  });

  $("fill-wrong-btn").addEventListener("click", () => {
    updateRoleUI("student");
    $("login-identifier").value = "22110045";
    $("login-password").value = "sai_mat_khau";
  });

  $("login-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const idInput = $("login-identifier");
    const passInput = $("login-password");
    const submitBtn = $("login-submit-btn");

    idInput.classList.remove("is-invalid");
    passInput.classList.remove("is-invalid");

    // State: submitting
    submitBtn.disabled = true;
    submitBtn.textContent = "Đang xác thực...";

    const result = await window.QVQAuth.authenticate({
      identifier: idInput.value,
      password: passInput.value,
      role: activeRole,
      rememberMe: $("login-remember").checked
    });

    if (result.state === "authenticated") {
      submitBtn.disabled = false;
      submitBtn.textContent = "Đăng Nhập";
      setAlert(null, "");
      showAuthenticatedView(result);
      return;
    }

    if (result.state === "locked_after_retries") {
      startLockCountdown();
      return;
    }

    // State: auth_error
    submitBtn.disabled = false;
    submitBtn.textContent = "Đăng Nhập";
    idInput.classList.add("is-invalid");
    passInput.classList.add("is-invalid");
    setAlert("danger", result.errorMessage);
  });

  $("shuffle-bank-btn").addEventListener("click", renderQuizBankPreview);

  $("logout-btn").addEventListener("click", () => {
    window.QVQAuth.logout();
    $("login-password").value = "";
    showLoginView();
  });

  // Init on load
  const existing = window.QVQAuth.getCurrentSession();
  if (existing) {
    showAuthenticatedView(existing);
  } else if (window.QVQAuth.getRemainingLockSeconds() > 0) {
    startLockCountdown();
  }
})();
