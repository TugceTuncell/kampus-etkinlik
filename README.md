# Kampüs Etkinlikleri — Sprint 11 (Full-Stack)

Tuğçe Tuncel · 2311012063

React, TypeScript, Vite (frontend) ve Express, Mongoose, MongoDB (backend) kullanılarak geliştirilen Kampüs Etkinlikleri uygulaması. Bu sprintte sahte veri kaldırılmış, tüm liste, detay, kayıt/giriş ve yönetim işlemleri ortak Axios istemcisi üzerinden backend API'ye bağlanmıştır.

## Klasör Yapısı

- `backend/` — Express + MongoDB REST API (JWT kimlik doğrulama ve CORS kısıtlaması)
- `frontend/` — React + TypeScript + Vite arayüzü

## Ortam Değişkenleri

Repoda `.env` dosyaları bulunmaz; çalıştırmadan önce her iki klasörde `.env.example` dosyalarından kendi `.env` dosyanızı oluşturun.

**`backend/.env`**
```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/kampus
JWT_SECRET=BURAYA_GIZLI_ANAHTAR
JWT_EXPIRES_IN=1h
CORS_ORIGIN=http://localhost:5173
