# 🤖 Mugi Bot DC

[![Node.js Version](https://img.shields.io/badge/Node.js-16+-green.svg)](https://nodejs.org/)
[![Discord.js Version](https://img.shields.io/badge/Discord.js-14.22.1-blue.svg)](https://discord.js.org/)
[![License](https://img.shields.io/badge/License-ISC-yellow.svg)](LICENSE)

Bot ini buat ngirim chat, daripada sepi ga ada yang chat :v

## 📋 Table of Contents

- [Fitur](#-fitur)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Setup](#-setup)
- [Usage](#-usage)
- [Configuration](#-configuration)
- [API Reference](#-api-reference)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

## ✨ Fitur

- 🚀 **Kirim Pesan Sekali**: Mengirim pesan ke channel Discord dan keluar otomatis.
- 🔧 **Konfigurasi Fleksibel**: Mendukung pesan dari CLI atau file environment.
- 🔒 **Keamanan**: Menggunakan environment variables untuk token dan konfigurasi sensitif.
- 📝 **Logging Detail**: Menampilkan status login, guilds, dan permission untuk debugging.
- ⚡ **Ringan**: Tidak memerlukan database atau penyimpanan persisten.

## 📋 Prerequisites

Sebelum memulai, pastikan Anda memiliki:

- **Node.js** versi 16.0.0 atau lebih baru ([Download](https://nodejs.org/))
- **npm** (biasanya sudah terinstall dengan Node.js)
- **Akun Discord** dengan akses ke [Discord Developer Portal](https://discord.com/developers/applications)
- **Bot Discord** yang sudah dibuat dan diinvite ke server target

## 🚀 Installation

1. **Clone Repository** (jika menggunakan Git):

   ```bash
   git clone https://github.com/your-username/bot-discord-send-once.git
   cd bot-discord-send-once
   ```

2. **Install Dependencies**:

   ```bash
   npm install
   ```

3. **Verifikasi Installation**:
   ```bash
   node --version
   npm --version
   ```

## ⚙️ Setup

### 1. Buat Bot di Discord Developer Portal

1. Kunjungi [Discord Developer Portal](https://discord.com/developers/applications).
2. Klik **"New Application"** dan beri nama bot Anda.
3. Pergi ke tab **"Bot"** di sidebar kiri.
4. Klik **"Add Bot"** untuk membuat bot.
5. Di bagian **"Token"**, klik **"Copy"** untuk mendapatkan token bot (simpan dengan aman!).

### 2. Invite Bot ke Server

1. Di Developer Portal, pergi ke tab **"OAuth2"** > **"URL Generator"**.
2. Pilih scope **"bot"**.
3. Pilih permission minimal: **"Send Messages"**.
4. Copy URL yang dihasilkan dan buka di browser untuk invite bot ke server Anda.

### 3. Konfigurasi Environment Variables

Buat file `.env` di root directory project:

```env
# Token bot dari Discord Developer Portal
DISCORD_TOKEN=YOUR_BOT_TOKEN_HERE

# ID channel tempat bot akan mengirim pesan
CHANNEL_ID=YOUR_CHANNEL_ID_HERE

# Pesan default (opsional, bisa diganti via CLI)
MESSAGE=---PERATURAN DI DESA KARBIT---\n- DILARANG MENGIRIMKAN KONTEN NSFW\n- DILARANG RASIS DAN SARA\n...
```

### 4. Dapatkan Channel ID

1. Aktifkan **Developer Mode** di Discord: User Settings > Advanced > Developer Mode.
2. Klik kanan channel target > **"Copy ID"**.
3. Paste ID tersebut ke `CHANNEL_ID` di file `.env`.

## 📖 Usage

### Basic Usage

Kirim pesan default dari `.env`:

```bash
node index.js
```

### Custom Message

Kirim pesan kustom via command line:

```bash
node index.js "Halo! Ini adalah pesan kustom dari bot."
```

### Multiple Lines Message

Gunakan quotes untuk pesan multi-line:

```bash
node index.js "Baris pertama\nBaris kedua\nBaris ketiga"
```

### Output Example

```
[dotenv@17.2.1] injecting env (3) from .env
Bot logged in as YourBot#1234
Guilds yang bot ada:
YourServer (123456789012345678)
Bot siap. Mencoba mengirim ke channel ID: 1411364752357068903
Channel name: general
Bot permissions in channel: ViewChannel,SendMessages,...
Pesan terkirim.
```

## 🔧 Configuration

### Environment Variables

| Variable      | Required | Description                     | Example   |
| ------------- | -------- | ------------------------------- | --------- |
| DISCORD_TOKEN | ✅       | Token bot dari Developer Portal | MTQx...   |
| CHANNEL_ID    | ✅       | ID channel target               | 141136... |
| MESSAGE       | ❌       | Pesan default (bisa multi-line) | Halo!     |

### File Structure

```
bot-discord-send-once/
├── index.js          # Main script
├── package.json      # Dependencies dan scripts
├── .env              # Environment variables (jangan commit!)
├── README.md         # Dokumentasi ini
└── node_modules/     # Dependencies (auto-generated)
```

## 📚 API Reference

### Main Function

```javascript
// Mengirim pesan sekali dan keluar
node index.js [message]
```

### Dependencies

- **discord.js** (^14.22.1): Library utama untuk Discord API
- **dotenv** (^17.2.1): Load environment variables

## 🔍 Troubleshooting

### Common Issues

#### 1. "Unknown Channel" Error

**Cause**: CHANNEL_ID salah atau bot tidak di server tersebut.
**Solution**:

- Verifikasi CHANNEL_ID dengan Developer Mode.
- Pastikan bot diinvite ke server yang benar.

#### 2. "Missing Permissions" Error

**Cause**: Bot tidak memiliki permission "Send Messages".
**Solution**:

- Di Discord: Channel Settings > Permissions > Allow "Send Messages" untuk bot.

#### 3. "Login Failed" Error

**Cause**: DISCORD_TOKEN salah atau expired.
**Solution**:

- Regenerate token di Developer Portal.
- Pastikan token tidak bocor.

#### 4. Bot Tidak Respond

**Cause**: Bot offline atau error internal.
**Solution**:

- Cek console output untuk error details.
- Pastikan Node.js dan dependencies terinstall dengan benar.

### Debug Mode

Untuk logging lebih detail, tambahkan ke `.env`:

```env
DEBUG=true
```

### Logs Analysis

Script akan menampilkan:

- Status login bot
- Daftar guilds yang bot ada
- Nama channel dan permissions
- Status pengiriman pesan

## 🤝 Contributing

Kontribusi sangat diterima! Silakan ikuti langkah berikut:

1. Fork repository ini
2. Buat branch fitur baru: `git checkout -b feature/AmazingFeature`
3. Commit perubahan: `git commit -m 'Add some AmazingFeature'`
4. Push ke branch: `git push origin feature/AmazingFeature`
5. Buat Pull Request

### Development Guidelines

- Gunakan ESLint untuk code style
- Tambahkan unit tests untuk fitur baru
- Update dokumentasi untuk perubahan signifikan
- Pastikan semua tests pass sebelum PR

## 📄 License

Distributed under the ISC License. See `LICENSE` for more information.

## 📞 Contact

**Project Owner**: [Utaaaa]

- **Discord**: @taawhoo
- **GitHub**: [https://github.com/tsubametaa](https://github.com/tsubametaa)
- **Project Link**: [https://github.com/tsubametaa/Mugi-DC](https://github.com/tsubametaa/Mugi-DC)

---

⭐ **Star this repo** jika project ini membantu Anda!

_Last updated: August 31, 2025_
