# react-auth-starter

> Full-stack-ready React authentication boilerplate — credential & Google OAuth via Firebase, schema validation with Yup, protected/public routing, and session persistence control out of the box.

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react" />
  <img src="https://img.shields.io/badge/Firebase-Auth-FFCA28?style=flat-square&logo=firebase" />
  <img src="https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite" />
  <img src="https://img.shields.io/badge/TailwindCSS-3-38BDF8?style=flat-square&logo=tailwindcss" />
  <img src="https://img.shields.io/badge/React_Hook_Form-7-EC5990?style=flat-square" />
  <img src="https://img.shields.io/badge/Yup-Validation-6B7280?style=flat-square" />
</p>
---
 
## 🇬🇧 English
 
### Overview
 
A clean, production-minded authentication boilerplate built with React. Implements two authentication strategies — email/password credentials and Google OAuth — under a unified UI. Route protection, form validation, and session persistence are handled out of the box so you can focus on building product, not auth plumbing.
 
### Features
 
- **Credential Authentication** — Email & password login/register flow via REST API
- **Google OAuth** — One-click sign-in via Firebase Authentication with `signInWithPopup`
- **Schema Validation** — Form validation powered by `react-hook-form` + `Yup` with `onBlur` mode for optimal UX
- **Password Strength Indicator** — Real-time visual feedback (Weak → Fair → Strong → Very Strong)
- **Protected Routes** — `ProtectedRoute` component blocks unauthenticated access and redirects to `/login`
- **Public Routes** — `PublicRoute` component prevents authenticated users from re-visiting login/register pages
- **Session Persistence Control** — "Remember me" checkbox dynamically writes token to `localStorage` (persistent) or `sessionStorage` (session-only)
- **Loading States** — All async operations are gated behind `isLoading` to prevent duplicate submissions
- **Error Handling** — Per-field validation errors and API-level error messages surfaced to the user
### Tech Stack
 
| Layer | Technology |
|---|---|
| UI Framework | React 18 |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Routing | React Router v6 |
| Form Management | React Hook Form |
| Validation | Yup |
| Auth Provider | Firebase Authentication |
| HTTP Client | Axios |
| Demo API | reqres.in |
 
### Architecture Decisions
 
#### Token Storage Strategy
 
```
Remember Me = ON  →  localStorage   (persists across browser sessions)
Remember Me = OFF →  sessionStorage  (cleared when tab is closed)
```
 
This gives users explicit control over their session lifetime — a pattern often overlooked in auth starters.
 
#### Dual Auth Strategy
 
The project demonstrates two separate authentication strategies working in parallel:
 
- **reqres.in** — Simulates a real REST API register/login flow. Ideal for showcasing credential-based auth without backend infrastructure.
- **Firebase** — Handles Google OAuth. Token is a real, signed JWT with a 1-hour expiry issued by Google's identity platform.
#### Route Guard Pattern
 
```
/           →  ProtectedRoute  →  redirects to /login  if no token
/login      →  PublicRoute     →  redirects to /       if token exists
/register   →  PublicRoute     →  redirects to /       if token exists
```
 
### Project Structure
 
```
src/
├── components/
│   ├── ProtectedRoute.jsx   # Blocks unauthenticated access
│   └── PublicRoute.jsx      # Blocks already-authenticated users
├── lib/
│   └── firebase.js          # Firebase app init, auth & Google provider
├── pages/
│   ├── Login.jsx            # Login form with Google OAuth
│   ├── Register.jsx         # Register form with password strength meter
│   └── Landing.jsx          # Protected landing page
├── schemas/
│   └── authSchemas.js       # Yup validation schemas
└── App.jsx                  # Route definitions
```
 
### Getting Started
 
**1. Clone the repository**
```bash
git clone https://github.com/mertkaya20/react-auth-starter.git
cd react-auth-starter
```
 
**2. Install dependencies**
```bash
npm install
```
 
**3. Configure environment variables**
```bash
cp .env.example .env
```
 
Fill in your `.env`:
```env
VITE_API_KEY=your_reqres_api_key
VITE_FIREBASE_API_KEY=your_firebase_api_key
```
 
**4. Start the dev server**
```bash
npm run dev
```
 
### Demo Credentials
 
| Flow | Email | Password |
|---|---|---|
| Login | `eve.holt@reqres.in` | `cityslicka` |
| Register | `eve.holt@reqres.in` | `pistol` |
 
> These credentials are provided by [reqres.in](https://reqres.in) for demo purposes.
 
---
 
## 🇹🇷 Türkçe
 
### Genel Bakış
 
React ile geliştirilmiş, production odaklı bir kimlik doğrulama başlangıç kitidir. E-posta/şifre tabanlı credential akışı ve Google OAuth olmak üzere iki farklı authentication stratejisini tek bir tutarlı arayüz altında sunar. Route koruması, form validasyonu ve oturum kalıcılığı yönetimi hazır olarak gelir; böylece auth altyapısıyla değil, ürününüzle ilgilenebilirsiniz.
 
### Özellikler
 
- **Credential Authentication** — REST API üzerinden e-posta & şifre ile giriş/kayıt akışı
- **Google OAuth** — Firebase Authentication ile `signInWithPopup` kullanılarak tek tıkla Google girişi
- **Şema Validasyonu** — `react-hook-form` + `Yup` kombinasyonu ile `onBlur` modunda form doğrulama
- **Şifre Güç Göstergesi** — Gerçek zamanlı görsel geri bildirim (Zayıf → Orta → Güçlü → Çok Güçlü)
- **Korumalı Rotalar** — `ProtectedRoute` bileşeni kimliği doğrulanmamış erişimi engeller ve `/login`'e yönlendirir
- **Genel Rotalar** — `PublicRoute` bileşeni giriş yapmış kullanıcıların login/register sayfalarına tekrar erişmesini önler
- **Oturum Kalıcılığı Kontrolü** — "Beni hatırla" seçeneği, token'ı dinamik olarak `localStorage`'a (kalıcı) veya `sessionStorage`'a (sekme kapanınca silinir) yazar
- **Loading State Yönetimi** — Tüm asenkron işlemler `isLoading` ile kontrol edilir, çift gönderim engellenir
- **Hata Yönetimi** — Alan bazlı validasyon hataları ve API kaynaklı hatalar kullanıcıya iletilir
### Teknik Yığın
 
| Katman | Teknoloji |
|---|---|
| UI Framework | React 18 |
| Build Aracı | Vite |
| Stillendirme | Tailwind CSS |
| Routing | React Router v6 |
| Form Yönetimi | React Hook Form |
| Validasyon | Yup |
| Auth Sağlayıcı | Firebase Authentication |
| HTTP İstemci | Axios |
| Demo API | reqres.in |
 
### Mimari Kararlar
 
#### Token Depolama Stratejisi
 
```
Beni hatırla = AÇIK   →  localStorage   (tarayıcı oturumları arasında kalıcı)
Beni hatırla = KAPALI →  sessionStorage  (sekme kapatıldığında silinir)
```
 
Bu yaklaşım, kullanıcılara oturum süresi üzerinde açık bir kontrol sağlar — auth starter'larda sıklıkla gözden kaçan bir detay.
 
#### İkili Auth Stratejisi
 
Proje, paralel çalışan iki ayrı authentication stratejisini göstermektedir:
 
- **reqres.in** — Backend altyapısı gerektirmeden gerçek bir REST API register/login akışını simüle eder.
- **Firebase** — Google OAuth'u yönetir. Token, Google'ın kimlik platformu tarafından imzalanan ve 1 saatlik geçerlilik süresi olan gerçek bir JWT'dir.
#### Route Guard Yapısı
 
```
/           →  ProtectedRoute  →  token yoksa /login'e yönlendirir
/login      →  PublicRoute     →  token varsa /'e yönlendirir
/register   →  PublicRoute     →  token varsa /'e yönlendirir
```
 
### Proje Yapısı
 
```
src/
├── components/
│   ├── ProtectedRoute.jsx   # Kimliği doğrulanmamış erişimi engeller
│   └── PublicRoute.jsx      # Giriş yapmış kullanıcıları engeller
├── lib/
│   └── firebase.js          # Firebase başlatma, auth & Google provider
├── pages/
│   ├── Login.jsx            # Google OAuth destekli giriş formu
│   ├── Register.jsx         # Şifre güç göstergeli kayıt formu
│   └── Landing.jsx          # Korumalı ana sayfa
├── schemas/
│   └── authSchemas.js       # Yup validasyon şemaları
└── App.jsx                  # Rota tanımları
```
 
### Başlarken
 
**1. Repoyu klonla**
```bash
git clone https://github.com/mertkaya20/react-auth-starter.git
cd react-auth-starter
```
 
**2. Bağımlılıkları yükle**
```bash
npm install
```
 
**3. Ortam değişkenlerini yapılandır**
```bash
cp .env.example .env
```
 
`.env` dosyasını doldur:
```env
VITE_API_KEY=reqres_api_anahtarın
VITE_FIREBASE_API_KEY=firebase_api_anahtarın
```
 
**4. Geliştirme sunucusunu başlat**
```bash
npm run dev
```
 
### Demo Kimlik Bilgileri
 
| Akış | E-posta | Şifre |
|---|---|---|
| Giriş | `eve.holt@reqres.in` | `cityslicka` |
| Kayıt | `eve.holt@reqres.in` | `pistol` |
 
> Bu kimlik bilgileri demo amacıyla [reqres.in](https://reqres.in) tarafından sağlanmaktadır.
 
---
 
## Author
 
**Mert Kaya**
 
[![LinkedIn](https://img.shields.io/badge/LinkedIn-mertkaya20-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/merttkaya20/)
[![GitHub](https://img.shields.io/badge/GitHub-mertkaya20-181717?style=flat-square&logo=github)](https://github.com/mertkaya20)
