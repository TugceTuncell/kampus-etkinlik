import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import * as authService from "../api/auth-service";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../api/client";

interface RegisterErrors {
  name?: string;
  email?: string;
  password?: string;
  password2?: string;
}

function RegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [apiError, setApiError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setApiError("");

    const found: RegisterErrors = {};
    if (name.trim().length < 3) found.name = "Ad soyad en az 3 karakter olmalı.";
    if (!email.includes("@")) found.email = "Geçerli bir e-posta girin.";
    if (password.length < 6) found.password = "Şifre en az 6 karakter olmalı.";
    if (password2 !== password) found.password2 = "Şifreler aynı değil.";
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    try {
      await authService.register({ name: name.trim(), email: email.trim(), password });
      await login(email.trim(), password);
      navigate("/admin");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        if (!err.response) setApiError("Sunucuya ulaşılamadı.");
        else if (err.response.status === 409) setApiError("Bu e-posta zaten kayıtlı.");
        else setApiError(getErrorMessage(err));
      } else {
        setApiError("Kayıt oluşturulamadı.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <h2 className="bolum-baslik">Kayıt Ol</h2>
      {apiError && <p className="mesaj mesaj-hata" role="alert">{apiError}</p>}
      <form className="form" noValidate onSubmit={handleSubmit}>
        <label htmlFor="name">Ad Soyad</label>
        <input id="name" autoComplete="name" value={name}
          onChange={(e) => { setName(e.target.value); setApiError(""); }}
          aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? "name-error" : undefined} />
        {errors.name && <span id="name-error" className="hata-metni">{errors.name}</span>}
        <label htmlFor="email">E-posta</label>
        <input id="email" type="email" autoComplete="email" value={email}
          onChange={(e) => { setEmail(e.target.value); setApiError(""); }}
          aria-invalid={errors.email ? true : undefined} aria-describedby={errors.email ? "email-error" : undefined} />
        {errors.email && <span id="email-error" className="hata-metni">{errors.email}</span>}
        <label htmlFor="password">Şifre</label>
        <input id="password" type="password" autoComplete="new-password" value={password}
          onChange={(e) => { setPassword(e.target.value); setApiError(""); }}
          aria-invalid={errors.password ? true : undefined} aria-describedby={errors.password ? "password-error" : undefined} />
        {errors.password && <span id="password-error" className="hata-metni">{errors.password}</span>}
        <label htmlFor="password2">Şifre (tekrar)</label>
        <input id="password2" type="password" autoComplete="new-password" value={password2}
          onChange={(e) => { setPassword2(e.target.value); setApiError(""); }}
          aria-invalid={errors.password2 ? true : undefined} aria-describedby={errors.password2 ? "password2-error" : undefined} />
        {errors.password2 && <span id="password2-error" className="hata-metni">{errors.password2}</span>}
        <button className="btn-git" type="submit" disabled={submitting}>
          {submitting ? "Kayıt yapılıyor..." : "Kayıt ol"}
        </button>
        <div className="auth-linkler"><Link to="/login">Zaten hesabın var mı? Giriş yap</Link></div>
      </form>
    </>
  );
}

export default RegisterPage;