import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../api/client";

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [apiError, setApiError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setApiError("");

    const found: { email?: string; password?: string } = {};
    if (!email.includes("@")) found.email = "Geçerli bir e-posta girin.";
    if (password.length < 6) found.password = "Şifre en az 6 karakter olmalı.";
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    try {
      await login(email.trim(), password);
      navigate("/admin");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        if (!err.response) setApiError("Sunucuya ulaşılamadı.");
        else if (err.response.status === 401) setApiError("E-posta ya da şifre hatalı.");
        else setApiError(getErrorMessage(err));
      } else {
        setApiError("Giriş yapılamadı.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <h2 className="bolum-baslik">Giriş Yap</h2>
      {apiError && <p className="mesaj mesaj-hata" role="alert">{apiError}</p>}
      <form className="form" noValidate onSubmit={handleSubmit}>
        <label htmlFor="email">E-posta</label>
        <input id="email" type="email" autoComplete="email" value={email}
          onChange={(e) => { setEmail(e.target.value); setApiError(""); }}
          aria-invalid={errors.email ? true : undefined} aria-describedby={errors.email ? "email-error" : undefined} />
        {errors.email && <span id="email-error" className="hata-metni">{errors.email}</span>}
        <label htmlFor="password">Şifre</label>
        <input id="password" type="password" autoComplete="current-password" value={password}
          onChange={(e) => { setPassword(e.target.value); setApiError(""); }}
          aria-invalid={errors.password ? true : undefined} aria-describedby={errors.password ? "password-error" : undefined} />
        {errors.password && <span id="password-error" className="hata-metni">{errors.password}</span>}
        <button className="btn-git" type="submit" disabled={submitting}>
          {submitting ? "Giriş yapılıyor..." : "Giriş yap"}
        </button>
        <div className="auth-linkler">
          <Link to="/forgot-password">Şifremi unuttum</Link>
          <Link to="/register">Hesabın yok mu? Kayıt ol</Link>
        </div>
      </form>
    </>
  );
}

export default LoginPage;