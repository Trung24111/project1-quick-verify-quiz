// Module Xác thực & Quản lý Phiên đăng nhập (Quick-Verify-Quiz — Tuần 3)
// Tuân thủ đúng 100% đặc tả IN - OUT (Phần A) trong docs/Thiet-ke-du-lieu-IN-OUT.docx
(function (global) {
  "use strict";

  const SESSION_KEY = "qvq_session";
  const LOCK_KEY = "qvq_login_lock";
  const MAX_FAILED_ATTEMPTS = 5;
  const LOCK_DURATION_SECONDS = 60;

  const EMAIL_REGEX = /^[\w.-]+@[\w.-]+\.\w{2,}$/;
  const ID_REGEX = /^[A-Za-z0-9]{5,12}$/;

  async function loadAccounts() {
    if (typeof fetch === "function" && window.location.protocol !== "file:") {
      try {
        const res = await fetch("data/accounts.json");
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.accounts)) return data.accounts;
        }
      } catch (_) {
        // Fallback sang window.QVQ_ACCOUNTS
      }
    }
    return Array.isArray(global.QVQ_ACCOUNTS) ? global.QVQ_ACCOUNTS : [];
  }

  function validateCredentials(identifier, password) {
    const cleanId = String(identifier || "").trim();
    const rawPass = String(password || "");

    if (!cleanId) {
      return { valid: false, errorMessage: "Vui lòng nhập Email hoặc Mã số sinh viên / Giảng viên." };
    }
    if (!EMAIL_REGEX.test(cleanId) && !ID_REGEX.test(cleanId)) {
      return { valid: false, errorMessage: "Định dạng Email hoặc Mã số (5–12 ký tự chữ/số) chưa hợp lệ." };
    }
    if (rawPass.length < 6) {
      return { valid: false, errorMessage: "Mật khẩu phải có tối thiểu 6 ký tự." };
    }
    return { valid: true, cleanId, errorMessage: null };
  }

  function getLockState() {
    try {
      const raw = sessionStorage.getItem(LOCK_KEY);
      if (!raw) return { failedAttempts: 0, lockUntil: 0 };
      const parsed = JSON.parse(raw);
      return {
        failedAttempts: Number(parsed.failedAttempts) || 0,
        lockUntil: Number(parsed.lockUntil) || 0
      };
    } catch (_) {
      return { failedAttempts: 0, lockUntil: 0 };
    }
  }

  function saveLockState(failedAttempts, lockUntil) {
    sessionStorage.setItem(LOCK_KEY, JSON.stringify({ failedAttempts, lockUntil }));
  }

  function getRemainingLockSeconds() {
    const { lockUntil } = getLockState();
    if (!lockUntil) return 0;
    const diff = Math.ceil((lockUntil - Date.now()) / 1000);
    if (diff <= 0) {
      saveLockState(0, 0);
      return 0;
    }
    return diff;
  }

  function saveSession(sessionObj, rememberMe) {
    const serialized = JSON.stringify(sessionObj);
    if (rememberMe) {
      localStorage.setItem(SESSION_KEY, serialized);
      sessionStorage.removeItem(SESSION_KEY);
    } else {
      sessionStorage.setItem(SESSION_KEY, serialized);
      localStorage.removeItem(SESSION_KEY);
    }
  }

  function getCurrentSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.isAuthenticated) return null;
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  }

  async function authenticate({ identifier, password, role, rememberMe }) {
    const lockedSec = getRemainingLockSeconds();
    if (lockedSec > 0) {
      return {
        state: "locked_after_retries",
        isAuthenticated: false,
        user: null,
        sessionToken: null,
        sessionExpiry: null,
        errorMessage: `Bạn đã nhập sai quá ${MAX_FAILED_ATTEMPTS} lần. Vui lòng thử lại sau ${lockedSec} giây.`,
        failedAttempts: MAX_FAILED_ATTEMPTS,
        lockRemainingSeconds: lockedSec
      };
    }

    const check = validateCredentials(identifier, password);
    if (!check.valid) {
      return {
        state: "auth_error",
        isAuthenticated: false,
        user: null,
        sessionToken: null,
        sessionExpiry: null,
        errorMessage: check.errorMessage,
        failedAttempts: getLockState().failedAttempts
      };
    }

    const accounts = await loadAccounts();
    const idLower = check.cleanId.toLowerCase();
    const matched = accounts.find(
      (acc) =>
        acc.role === role &&
        (acc.email.toLowerCase() === idLower || acc.studentId.toLowerCase() === idLower) &&
        acc.password === password
    );

    if (!matched) {
      const nextFailed = getLockState().failedAttempts + 1;
      if (nextFailed >= MAX_FAILED_ATTEMPTS) {
        const lockUntil = Date.now() + LOCK_DURATION_SECONDS * 1000;
        saveLockState(nextFailed, lockUntil);
        return {
          state: "locked_after_retries",
          isAuthenticated: false,
          user: null,
          sessionToken: null,
          sessionExpiry: null,
          errorMessage: `Nhập sai liên tiếp ${MAX_FAILED_ATTEMPTS} lần. Tài khoản tạm khóa trong ${LOCK_DURATION_SECONDS} giây.`,
          failedAttempts: nextFailed,
          lockRemainingSeconds: LOCK_DURATION_SECONDS
        };
      }
      saveLockState(nextFailed, 0);
      return {
        state: "auth_error",
        isAuthenticated: false,
        user: null,
        sessionToken: null,
        sessionExpiry: null,
        errorMessage: `Email/Mã số hoặc mật khẩu không chính xác (sai ${nextFailed}/${MAX_FAILED_ATTEMPTS} lần).`,
        failedAttempts: nextFailed
      };
    }

    saveLockState(0, 0);
    const expiryDate = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
    const session = {
      state: "authenticated",
      isAuthenticated: true,
      user: {
        studentId: matched.studentId,
        fullName: matched.fullName,
        email: matched.email,
        className: matched.className,
        role: matched.role
      },
      sessionToken: "qvq_sess_" + Math.random().toString(36).slice(2, 10),
      sessionExpiry: expiryDate,
      errorMessage: null,
      failedAttempts: 0
    };
    saveSession(session, Boolean(rememberMe));
    return session;
  }

  global.QVQAuth = {
    authenticate,
    getCurrentSession,
    getRemainingLockSeconds,
    logout,
    validateCredentials
  };
})(window);
