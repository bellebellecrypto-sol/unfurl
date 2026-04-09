import React, { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  AlertCircle,
  CircleCheck,
  ArrowLeft,
  KeyRound,
} from "lucide-react";
import { storeUser, nameFromEmail } from "./authStore";

type AuthMode = "login" | "signup";
type View = "auth" | "forgot" | "forgot-sent" | "reset" | "reset-done";

interface FormErrors {
  email?: string;
  password?: string;
  confirmPassword?: string;
  general?: string;
}

const mockGoogleAccounts = [
  { name: "Belle Green", email: "belle.green@gmail.com", avatar: "BG" },
  { name: "Test User", email: "test@example.com", avatar: "TU" },
];

const GOOGLE_SVG_PATHS = {
  blue: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z",
  green: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z",
  yellow: "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z",
  red: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z",
};

function GoogleIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path d={GOOGLE_SVG_PATHS.blue} fill="#4285F4" />
      <path d={GOOGLE_SVG_PATHS.green} fill="#34A853" />
      <path d={GOOGLE_SVG_PATHS.yellow} fill="#FBBC05" />
      <path d={GOOGLE_SVG_PATHS.red} fill="#EA4335" />
    </svg>
  );
}

function Spinner({ label }: { label: string }) {
  return (
    <span className="flex items-center justify-center gap-2">
      <motion.span
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="inline-block w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
      />
      {label}
    </span>
  );
}

export function AuthScreen() {
  const [mode, setMode] = useState<AuthMode>("signup");
  const [view, setView] = useState<View>("auth");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotError, setForgotError] = useState("");
  const [forgotSubmitting, setForgotSubmitting] = useState(false);

  const [newPassword, setNewPassword] = useState("");
  const [newPasswordConfirm, setNewPasswordConfirm] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [resetErrors, setResetErrors] = useState<{
    password?: string;
    confirm?: string;
  }>({});
  const [resetSubmitting, setResetSubmitting] = useState(false);

  const [showGooglePicker, setShowGooglePicker] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const navigate = useNavigate();

  const validateEmail = (v: string) => {
    if (!v.trim()) return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Enter a valid email";
    return undefined;
  };
  const validatePassword = (v: string) => {
    if (!v) return "Password is required";
    if (v.length < 8) return "At least 8 characters";
    return undefined;
  };
  const validateConfirm = (v: string) => {
    if (mode !== "signup") return undefined;
    if (!v) return "Please confirm your password";
    if (v !== password) return "Passwords do not match";
    return undefined;
  };

  const validate = () => {
    const e: FormErrors = {};
    const em = validateEmail(email);
    const pw = validatePassword(password);
    const cf = validateConfirm(confirmPassword);
    if (em) e.email = em;
    if (pw) e.password = pw;
    if (cf) e.confirmPassword = cf;
    return e;
  };

  const handleBlur = (field: string) => {
    setTouched((p) => ({ ...p, [field]: true }));
    const n = { ...errors };
    if (field === "email") {
      const e = validateEmail(email);
      if (e) n.email = e;
      else delete n.email;
    }
    if (field === "password") {
      const e = validatePassword(password);
      if (e) n.password = e;
      else delete n.password;
    }
    if (field === "confirmPassword") {
      const e = validateConfirm(confirmPassword);
      if (e) n.confirmPassword = e;
      else delete n.confirmPassword;
    }
    setErrors(n);
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setTouched({ email: true, password: true, confirmPassword: true });
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    setErrors({});
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1400));

    if (
      mode === "login" &&
      email !== "test@example.com" &&
      email !== "belle.green@gmail.com"
    ) {
      setErrors({ general: "Incorrect email or password." });
      setIsSubmitting(false);
      return;
    }

    if (mode === "login" && password !== "password123") {
      setErrors({ general: "Incorrect email or password." });
      setIsSubmitting(false);
      return;
    }

    setIsSubmitting(false);
    setSuccess(true);
    storeUser({ email, name: nameFromEmail(email) });
    setTimeout(() => navigate("/"), 1100);
  };

  const switchMode = (m: AuthMode) => {
    setMode(m);
    setErrors({});
    setTouched({});
    setSuccess(false);
    setConfirmPassword("");
  };

  const handleForgotSubmit = async () => {
    const err = validateEmail(forgotEmail);
    if (err) {
      setForgotError(err);
      return;
    }
    setForgotError("");
    setForgotSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setForgotSubmitting(false);
    setView("forgot-sent");
  };

  const handleResetSubmit = async () => {
    const errs: { password?: string; confirm?: string } = {};
    if (!newPassword) errs.password = "Password is required";
    else if (newPassword.length < 8) errs.password = "At least 8 characters";
    if (!newPasswordConfirm) errs.confirm = "Please confirm your password";
    else if (newPasswordConfirm !== newPassword)
      errs.confirm = "Passwords do not match";
    if (Object.keys(errs).length) {
      setResetErrors(errs);
      return;
    }
    setResetErrors({});
    setResetSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setResetSubmitting(false);
    setView("reset-done");
  };

  const handleGoogleSelect = async (account: (typeof mockGoogleAccounts)[0]) => {
    setGoogleLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setGoogleLoading(false);
    setShowGooglePicker(false);
    setEmail(account.email);
    setSuccess(true);
    storeUser({ email: account.email, name: account.name });
    setTimeout(() => navigate("/"), 1100);
  };

  const inputCls = "w-full pl-11 pr-4 py-3.5 rounded-xl outline-none transition-all";
  const inputOk = "border-2 border-[rgba(42,8,24,0.10)] focus:border-[rgba(79,12,40,0.30)] focus:ring-2 focus:ring-[rgba(79,12,40,0.08)]";
  const inputErr = "border-2 border-[#B91C3A] focus:border-[#B91C3A] focus:ring-2 focus:ring-[rgba(185,28,58,0.12)]";

  // ── Success screen ──
  if (success) {
    return (
      <div
        className="min-h-screen max-w-md mx-auto flex flex-col items-center justify-center px-6"
        style={{ backgroundColor: "var(--unfurl-surface)" }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
          style={{ backgroundColor: "rgba(186,215,151,0.25)" }}
        >
          <CircleCheck className="w-10 h-10" style={{ color: "#BAD797" }} />
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ color: "var(--unfurl-dark)" }}
        >
          {mode === "signup" ? "You're in!" : "Welcome back!"}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-2"
          style={{
            fontFamily: "var(--unfurl-font-mono)",
            fontStyle: "italic",
            fontSize: "14px",
            color: "rgba(42,8,24,0.45)",
          }}
        >
          {mode === "signup"
            ? "Your plant care journey starts now."
            : "Your plants missed you."}
        </motion.p>
      </div>
    );
  }

  // ── Forgot password: enter email ──
  if (view === "forgot") {
    return (
      <div
        className="min-h-screen max-w-md mx-auto flex flex-col px-6 py-14"
        style={{ backgroundColor: "var(--unfurl-surface)" }}
      >
        <button
          onClick={() => setView("auth")}
          className="flex items-center gap-1.5 mb-8 self-start"
          style={{
            fontFamily: "var(--unfurl-font-body)",
            fontSize: "14px",
            color: "rgba(42,8,24,0.5)",
          }}
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
          Back
        </button>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1"
        >
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
            style={{ backgroundColor: "rgba(79,12,40,0.08)" }}
          >
            <KeyRound
              className="w-7 h-7"
              strokeWidth={1.5}
              style={{ color: "var(--unfurl-hero)" }}
            />
          </div>

          <h2 style={{ color: "var(--unfurl-dark)" }}>Reset password</h2>
          <p
            className="mt-2 mb-6"
            style={{
              fontFamily: "var(--unfurl-font-body)",
              fontSize: "14px",
              color: "rgba(42,8,24,0.5)",
              lineHeight: 1.5,
            }}
          >
            Enter the email associated with your account and we'll send you a
            link to reset your password.
          </p>

          <div className="relative mb-2">
            <Mail
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5"
              style={{ color: "rgba(42,8,24,0.3)" }}
              strokeWidth={1.5}
            />
            <input
              type="email"
              placeholder="Email address"
              value={forgotEmail}
              onChange={(e) => {
                setForgotEmail(e.target.value);
                if (forgotError) setForgotError("");
              }}
              className={`${inputCls} ${forgotError ? inputErr : inputOk}`}
              style={{
                backgroundColor: "var(--unfurl-surface)",
                color: "var(--unfurl-dark)",
              }}
            />
          </div>

          <AnimatePresence>
            {forgotError && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="flex items-center gap-1 mb-4 ml-1"
                style={{ fontSize: "12px", color: "#B91C3A" }}
              >
                <AlertCircle className="w-3 h-3" />
                {forgotError}
              </motion.p>
            )}
          </AnimatePresence>

          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleForgotSubmit}
            disabled={forgotSubmitting}
            className="w-full py-3.5 rounded-full mt-4 transition-all"
            style={{
              backgroundColor: forgotSubmitting ? "rgba(79,12,40,0.6)" : "var(--unfurl-hero)",
              color: "#FFFFFF",
              fontFamily: "var(--unfurl-font-body)",
              fontSize: "16px",
              fontWeight: 600,
              cursor: forgotSubmitting ? "not-allowed" : "pointer",
            }}
          >
            {forgotSubmitting ? <Spinner label="Sending..." /> : "Send Reset Link"}
          </motion.button>
        </motion.div>
      </div>
    );
  }

  // ── Forgot password: email sent ──
  if (view === "forgot-sent") {
    return (
      <div
        className="min-h-screen max-w-md mx-auto flex flex-col items-center justify-center px-6"
        style={{ backgroundColor: "var(--unfurl-surface)" }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
          style={{ backgroundColor: "rgba(186,215,151,0.25)" }}
        >
          <Mail className="w-10 h-10" style={{ color: "#BAD797" }} />
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ color: "var(--unfurl-dark)" }}
        >
          Check your email
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-2 text-center max-w-xs"
          style={{
            fontFamily: "var(--unfurl-font-body)",
            fontSize: "14px",
            color: "rgba(42,8,24,0.5)",
            lineHeight: 1.5,
          }}
        >
          We sent a reset link to{" "}
          <span style={{ fontWeight: 600, color: "var(--unfurl-dark)" }}>
            {forgotEmail}
          </span>
          . It may take a minute to arrive.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="flex flex-col items-center gap-3 mt-8 w-full"
        >
          <button
            onClick={() => setView("reset")}
            className="w-full py-3.5 rounded-full transition-transform active:scale-[0.97]"
            style={{
              backgroundColor: "var(--unfurl-hero)",
              color: "#FFFFFF",
              fontFamily: "var(--unfurl-font-body)",
              fontSize: "16px",
              fontWeight: 600,
            }}
          >
            I have the code — reset now
          </button>
          <button
            onClick={() => { setView("auth"); setMode("login"); }}
            className="py-2"
            style={{
              fontFamily: "var(--unfurl-font-body)",
              fontSize: "13px",
              color: "rgba(42,8,24,0.45)",
            }}
          >
            Back to log in
          </button>
        </motion.div>
      </div>
    );
  }

  // ── Reset password: new password form ──
  if (view === "reset") {
    return (
      <div
        className="min-h-screen max-w-md mx-auto flex flex-col px-6 py-14"
        style={{ backgroundColor: "var(--unfurl-surface)" }}
      >
        <button
          onClick={() => setView("forgot-sent")}
          className="flex items-center gap-1.5 mb-8 self-start"
          style={{
            fontFamily: "var(--unfurl-font-body)",
            fontSize: "14px",
            color: "rgba(42,8,24,0.5)",
          }}
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
          Back
        </button>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
            style={{ backgroundColor: "rgba(79,12,40,0.08)" }}
          >
            <Lock className="w-7 h-7" strokeWidth={1.5} style={{ color: "var(--unfurl-hero)" }} />
          </div>

          <h2 style={{ color: "var(--unfurl-dark)" }}>New password</h2>
          <p
            className="mt-2 mb-6"
            style={{
              fontFamily: "var(--unfurl-font-body)",
              fontSize: "14px",
              color: "rgba(42,8,24,0.5)",
              lineHeight: 1.5,
            }}
          >
            Choose a strong password — at least 8 characters.
          </p>

          <div className="space-y-4">
            <div>
              <div className="relative">
                <Lock
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5"
                  style={{ color: "rgba(42,8,24,0.3)" }}
                  strokeWidth={1.5}
                />
                <input
                  type={showNewPassword ? "text" : "password"}
                  placeholder="New password"
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    if (resetErrors.password)
                      setResetErrors((p) => ({ ...p, password: undefined }));
                  }}
                  className={`${inputCls} pr-11 ${resetErrors.password ? inputErr : inputOk}`}
                  style={{
                    backgroundColor: "var(--unfurl-surface)",
                    color: "var(--unfurl-dark)",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: "rgba(42,8,24,0.3)" }}
                >
                  {showNewPassword ? (
                    <EyeOff className="w-5 h-5" strokeWidth={1.5} />
                  ) : (
                    <Eye className="w-5 h-5" strokeWidth={1.5} />
                  )}
                </button>
              </div>
              {resetErrors.password && (
                <p
                  className="flex items-center gap-1 mt-1.5 ml-1"
                  style={{ fontSize: "12px", color: "#B91C3A" }}
                >
                  <AlertCircle className="w-3 h-3" />
                  {resetErrors.password}
                </p>
              )}

              {newPassword.length > 0 && (
                <div className="flex gap-1.5 mt-2 ml-1">
                  {[1, 2, 3, 4].map((i) => {
                    const strength =
                      newPassword.length >= 12 &&
                      /[A-Z]/.test(newPassword) &&
                      /\d/.test(newPassword)
                        ? 4
                        : newPassword.length >= 10 && /[A-Z]/.test(newPassword)
                        ? 3
                        : newPassword.length >= 8
                        ? 2
                        : 1;
                    const active = i <= strength;
                    const color =
                      strength <= 1
                        ? "#B91C3A"
                        : strength === 2
                        ? "#5C3A2E"
                        : strength === 3
                        ? "#A3B4D4"
                        : "#BAD797";
                    return (
                      <div
                        key={i}
                        className="h-1 rounded-full flex-1 transition-all duration-300"
                        style={{
                          backgroundColor: active ? color : "rgba(42,8,24,0.08)",
                        }}
                      />
                    );
                  })}
                </div>
              )}
            </div>

            <div>
              <div className="relative">
                <Lock
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5"
                  style={{ color: "rgba(42,8,24,0.3)" }}
                  strokeWidth={1.5}
                />
                <input
                  type="password"
                  placeholder="Confirm new password"
                  value={newPasswordConfirm}
                  onChange={(e) => {
                    setNewPasswordConfirm(e.target.value);
                    if (resetErrors.confirm)
                      setResetErrors((p) => ({ ...p, confirm: undefined }));
                  }}
                  className={`${inputCls} ${resetErrors.confirm ? inputErr : inputOk}`}
                  style={{
                    backgroundColor: "var(--unfurl-surface)",
                    color: "var(--unfurl-dark)",
                  }}
                />
              </div>
              {resetErrors.confirm && (
                <p
                  className="flex items-center gap-1 mt-1.5 ml-1"
                  style={{ fontSize: "12px", color: "#B91C3A" }}
                >
                  <AlertCircle className="w-3 h-3" />
                  {resetErrors.confirm}
                </p>
              )}
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleResetSubmit}
            disabled={resetSubmitting}
            className="w-full py-3.5 rounded-full mt-6 transition-all"
            style={{
              backgroundColor: resetSubmitting ? "rgba(79,12,40,0.6)" : "var(--unfurl-hero)",
              color: "#FFFFFF",
              fontFamily: "var(--unfurl-font-body)",
              fontSize: "16px",
              fontWeight: 600,
              cursor: resetSubmitting ? "not-allowed" : "pointer",
            }}
          >
            {resetSubmitting ? <Spinner label="Updating..." /> : "Reset Password"}
          </motion.button>
        </motion.div>
      </div>
    );
  }

  // ── Reset done ──
  if (view === "reset-done") {
    return (
      <div
        className="min-h-screen max-w-md mx-auto flex flex-col items-center justify-center px-6"
        style={{ backgroundColor: "var(--unfurl-surface)" }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
          style={{ backgroundColor: "rgba(186,215,151,0.25)" }}
        >
          <CircleCheck className="w-10 h-10" style={{ color: "#BAD797" }} />
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ color: "var(--unfurl-dark)" }}
        >
          Password updated
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-2 text-center"
          style={{
            fontFamily: "var(--unfurl-font-body)",
            fontSize: "14px",
            color: "rgba(42,8,24,0.5)",
            lineHeight: 1.5,
          }}
        >
          Your password has been reset. You can now log in.
        </motion.p>
        <motion.button
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          onClick={() => { setView("auth"); setMode("login"); setPassword(""); }}
          className="mt-6 w-full py-3.5 rounded-full transition-transform active:scale-[0.97]"
          style={{
            backgroundColor: "var(--unfurl-hero)",
            color: "#FFFFFF",
            fontFamily: "var(--unfurl-font-body)",
            fontSize: "16px",
            fontWeight: 600,
          }}
        >
          Back to Log In
        </motion.button>
      </div>
    );
  }

  // ── Main auth form ──
  return (
    <div
      className="min-h-screen max-w-md mx-auto flex flex-col items-center px-6 py-14"
      style={{ backgroundColor: "var(--unfurl-surface)" }}
    >
      <motion.p
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        style={{
          fontFamily: "var(--unfurl-font-display)",
          fontSize: "36px",
          fontWeight: 500,
          color: "var(--unfurl-hero)",
          lineHeight: 1,
        }}
      >
        unfurl
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="mt-2 mb-8"
        style={{
          fontFamily: "var(--unfurl-font-mono)",
          fontStyle: "italic",
          fontSize: "13px",
          color: "rgba(42,8,24,0.4)",
        }}
      >
        Your personal plant companion
      </motion.p>

      <div
        className="w-full rounded-lg p-1 flex mb-6"
        style={{ backgroundColor: "rgba(42,8,24,0.05)" }}
      >
        {(["signup", "login"] as AuthMode[]).map((m) => (
          <button
            key={m}
            onClick={() => switchMode(m)}
            className="flex-1 py-2.5 rounded-md transition-all duration-200"
            style={{
              backgroundColor: mode === m ? "var(--unfurl-surface)" : "transparent",
              boxShadow: mode === m ? "0 1px 3px rgba(42,8,24,0.08)" : "none",
              fontFamily: "var(--unfurl-font-body)",
              fontSize: "13px",
              fontWeight: 500,
              color: mode === m ? "var(--unfurl-dark)" : "rgba(42,8,24,0.4)",
            }}
          >
            {m === "signup" ? "Sign Up" : "Log In"}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {errors.general && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="w-full mb-4 overflow-hidden"
          >
            <div
              className="flex items-center gap-2 rounded-xl px-4 py-3"
              style={{ backgroundColor: "rgba(185,28,58,0.08)", color: "#B91C3A" }}
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span style={{ fontSize: "13px" }}>{errors.general}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit} className="w-full space-y-4" noValidate>
        <div>
          <div className="relative">
            <Mail
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5"
              style={{ color: "rgba(42,8,24,0.3)" }}
              strokeWidth={1.5}
            />
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (touched.email) {
                  const err = validateEmail(e.target.value);
                  setErrors((p) => {
                    const n = { ...p };
                    if (err) n.email = err;
                    else delete n.email;
                    return n;
                  });
                }
              }}
              onBlur={() => handleBlur("email")}
              className={`${inputCls} ${touched.email && errors.email ? inputErr : inputOk}`}
              style={{
                backgroundColor: "var(--unfurl-surface)",
                color: "var(--unfurl-dark)",
              }}
            />
          </div>
          <AnimatePresence>
            {touched.email && errors.email && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="flex items-center gap-1 mt-1.5 ml-1"
                style={{ fontSize: "12px", color: "#B91C3A" }}
              >
                <AlertCircle className="w-3 h-3" />
                {errors.email}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div>
          <div className="relative">
            <Lock
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5"
              style={{ color: "rgba(42,8,24,0.3)" }}
              strokeWidth={1.5}
            />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (touched.password) {
                  const err = validatePassword(e.target.value);
                  setErrors((p) => {
                    const n = { ...p };
                    if (err) n.password = err;
                    else delete n.password;
                    return n;
                  });
                }
              }}
              onBlur={() => handleBlur("password")}
              className={`${inputCls} pr-11 ${touched.password && errors.password ? inputErr : inputOk}`}
              style={{
                backgroundColor: "var(--unfurl-surface)",
                color: "var(--unfurl-dark)",
              }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2"
              style={{ color: "rgba(42,8,24,0.3)" }}
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" strokeWidth={1.5} />
              ) : (
                <Eye className="w-5 h-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
          <AnimatePresence>
            {touched.password && errors.password && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="flex items-center gap-1 mt-1.5 ml-1"
                style={{ fontSize: "12px", color: "#B91C3A" }}
              >
                <AlertCircle className="w-3 h-3" />
                {errors.password}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {mode === "signup" && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="relative">
                <Lock
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5"
                  style={{ color: "rgba(42,8,24,0.3)" }}
                  strokeWidth={1.5}
                />
                <input
                  type={showConfirm ? "text" : "password"}
                  placeholder="Confirm password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (touched.confirmPassword) {
                      const err = validateConfirm(e.target.value);
                      setErrors((p) => {
                        const n = { ...p };
                        if (err) n.confirmPassword = err;
                        else delete n.confirmPassword;
                        return n;
                      });
                    }
                  }}
                  onBlur={() => handleBlur("confirmPassword")}
                  className={`${inputCls} pr-11 ${touched.confirmPassword && errors.confirmPassword ? inputErr : inputOk}`}
                  style={{
                    backgroundColor: "var(--unfurl-surface)",
                    color: "var(--unfurl-dark)",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: "rgba(42,8,24,0.3)" }}
                >
                  {showConfirm ? (
                    <EyeOff className="w-5 h-5" strokeWidth={1.5} />
                  ) : (
                    <Eye className="w-5 h-5" strokeWidth={1.5} />
                  )}
                </button>
              </div>
              <AnimatePresence>
                {touched.confirmPassword && errors.confirmPassword && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="flex items-center gap-1 mt-1.5 ml-1"
                    style={{ fontSize: "12px", color: "#B91C3A" }}
                  >
                    <AlertCircle className="w-3 h-3" />
                    {errors.confirmPassword}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {mode === "login" && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => { setForgotEmail(email); setView("forgot"); }}
              style={{
                fontFamily: "var(--unfurl-font-body)",
                fontSize: "13px",
                color: "var(--unfurl-hero)",
              }}
            >
              Forgot password?
            </button>
          </div>
        )}

        <motion.button
          type="submit"
          disabled={isSubmitting}
          whileTap={{ scale: 0.97 }}
          className="w-full py-3.5 rounded-full transition-all"
          style={{
            backgroundColor: isSubmitting ? "rgba(79,12,40,0.6)" : "var(--unfurl-hero)",
            color: "#FFFFFF",
            fontFamily: "var(--unfurl-font-body)",
            fontSize: "16px",
            fontWeight: 600,
            cursor: isSubmitting ? "not-allowed" : "pointer",
          }}
        >
          {isSubmitting ? (
            <Spinner label={mode === "signup" ? "Creating account..." : "Logging in..."} />
          ) : mode === "signup" ? (
            "Sign Up"
          ) : (
            "Log In"
          )}
        </motion.button>
      </form>

      <div className="w-full flex items-center gap-3 my-6">
        <div className="flex-1 h-px" style={{ backgroundColor: "var(--unfurl-neutral)" }} />
        <span
          style={{
            fontFamily: "var(--unfurl-font-mono)",
            fontSize: "10px",
            letterSpacing: "1.5px",
            textTransform: "uppercase" as const,
            color: "rgba(42,8,24,0.25)",
          }}
        >
          or
        </span>
        <div className="flex-1 h-px" style={{ backgroundColor: "var(--unfurl-neutral)" }} />
      </div>

      <button
        onClick={() => setShowGooglePicker(true)}
        className="w-full flex items-center justify-center gap-3 py-3.5 rounded-full transition-colors active:scale-[0.97]"
        style={{
          border: "1px solid var(--unfurl-neutral)",
          backgroundColor: "var(--unfurl-surface)",
          color: "var(--unfurl-dark)",
        }}
      >
        <GoogleIcon className="w-5 h-5" />
        Continue with Google
      </button>

      <p className="mt-8" style={{ fontSize: "13px", color: "rgba(42,8,24,0.4)" }}>
        {mode === "signup" ? (
          <>
            Already have an account?{" "}
            <button
              onClick={() => switchMode("login")}
              style={{ color: "var(--unfurl-hero)", textDecoration: "underline", textUnderlineOffset: "2px" }}
            >
              Log in
            </button>
          </>
        ) : (
          <>
            Don&apos;t have an account?{" "}
            <button
              onClick={() => switchMode("signup")}
              style={{ color: "var(--unfurl-hero)", textDecoration: "underline", textUnderlineOffset: "2px" }}
            >
              Sign up
            </button>
          </>
        )}
      </p>

      <AnimatePresence>
        {showGooglePicker && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-center"
            style={{ backgroundColor: "rgba(42,8,24,0.3)" }}
            onClick={() => !googleLoading && setShowGooglePicker(false)}
          >
            <motion.div
              initial={{ y: 400, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 400, opacity: 0 }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-t-3xl pb-10 overflow-hidden"
              style={{ backgroundColor: "var(--unfurl-surface)" }}
            >
              <div className="flex justify-center pt-3 pb-2">
                <div className="w-9 h-1.5 rounded-full" style={{ backgroundColor: "var(--unfurl-neutral)" }} />
              </div>

              <div className="px-6 pt-2 pb-4 flex items-center gap-3">
                <GoogleIcon className="w-6 h-6" />
                <div>
                  <p style={{ fontFamily: "var(--unfurl-font-body)", fontSize: "16px", fontWeight: 600, color: "var(--unfurl-dark)" }}>
                    Sign in with Google
                  </p>
                  <p style={{ fontFamily: "var(--unfurl-font-body)", fontSize: "12px", color: "rgba(42,8,24,0.45)" }}>
                    Choose an account to continue to Unfurl
                  </p>
                </div>
              </div>

              <div className="h-px" style={{ backgroundColor: "var(--unfurl-neutral)" }} />

              {googleLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-t-3xl"
                  style={{ backgroundColor: "rgba(242,238,232,0.92)" }}
                >
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="inline-block w-8 h-8 border-3 rounded-full mb-3"
                    style={{ borderColor: "rgba(42,8,24,0.1)", borderTopColor: "var(--unfurl-hero)" }}
                  />
                  <p style={{ fontFamily: "var(--unfurl-font-body)", fontSize: "14px", color: "rgba(42,8,24,0.5)" }}>
                    Signing in...
                  </p>
                </motion.div>
              )}

              <div className="py-2">
                {mockGoogleAccounts.map((account) => (
                  <button
                    key={account.email}
                    onClick={() => handleGoogleSelect(account)}
                    disabled={googleLoading}
                    className="w-full flex items-center gap-3 px-6 py-3.5 text-left transition-colors hover:bg-[rgba(42,8,24,0.03)]"
                  >
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                      style={{ backgroundColor: "var(--unfurl-hero)", color: "#FFFFFF", fontFamily: "var(--unfurl-font-body)", fontSize: "13px", fontWeight: 600 }}
                    >
                      {account.avatar}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate" style={{ fontFamily: "var(--unfurl-font-body)", fontSize: "14px", fontWeight: 600, color: "var(--unfurl-dark)" }}>
                        {account.name}
                      </p>
                      <p className="truncate" style={{ fontFamily: "var(--unfurl-font-body)", fontSize: "12px", color: "rgba(42,8,24,0.45)" }}>
                        {account.email}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="h-px mx-6" style={{ backgroundColor: "var(--unfurl-neutral)" }} />

              <button
                onClick={() => handleGoogleSelect({ name: "Another User", email: "another@gmail.com", avatar: "AU" })}
                disabled={googleLoading}
                className="w-full flex items-center gap-3 px-6 py-3.5 text-left transition-colors hover:bg-[rgba(42,8,24,0.03)]"
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                  style={{ border: "1px solid var(--unfurl-neutral)", color: "rgba(42,8,24,0.4)" }}
                >
                  <Mail className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <p style={{ fontFamily: "var(--unfurl-font-body)", fontSize: "14px", fontWeight: 500, color: "rgba(42,8,24,0.6)" }}>
                  Use another account
                </p>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
