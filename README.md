# Story Clean - Real (Story HD jalan nyata)

## Yang sudah jadi
- `public/index.html` = web kamu (link grup sudah ganti ke https://chat.whatsapp.com/E0x2vAzvbGV8WS1X95nNLx?s=sh&p=a&iam=2, mode gratis aktif)
- `bot-wa/` = bot WhatsApp asli untuk nomor +60109044199
- `supabase/schema.sql` = database untuk kode Story HD
- `supabase/storage` = tempat file HD (biar tidak hilang saat restart)

---

## PANDUAN PELAN-PELAN (kita kerjakan bareng)

### LANGKAH 1 - Siapkan Supabase (5 menit)
1. Buka https://supabase.com -> Login -> New Project (beri nama story-clean)
2. Tunggu project jadi, buka **SQL Editor** -> New Query -> copy-paste isi file `supabase/schema.sql` -> Run
3. Buka **Storage** -> New Bucket -> nama `story-hd` -> Public = ON -> Create
4. Buka **Project Settings -> API** -> copy:
   - `Project URL` (misal https://abcd.supabase.co)
   - `anon key`
   - `service_role key` (jaga rahasia)

> Setelah ini kabari saya "supabase jadi", saya pandu langkah 2

### LANGKAH 2 - Deploy Web ke Vercel (3 menit)
1. Push folder `story-clean-realtime` ke GitHub
2. Vercel -> Add New Project -> Import GitHub repo -> Deploy
3. Di Vercel **Settings -> Environment Variables** isi:
   - `SUPABASE_URL` = Project URL tadi
   - `SUPABASE_SERVICE_KEY` = service_role key
4. Redeploy

> Kabari "vercel jadi"

### LANGKAH 3 - Deploy Bot ke Railway (agar 24 jam nyala)
1. Buka https://railway.app -> Login dengan GitHub -> New Project -> Deploy from GitHub -> pilih repo bot-wa ATAU Deploy from repo yang sama (Railway akan deteksi railway.json)
2. Di Railway **Variables** isi:
   - `BOT_NUMBER=60109044199`
   - `SUPABASE_URL` (sama)
   - `SUPABASE_KEY` = anon key
   - `GROUP_INVITE` = https://chat.whatsapp.com/E0x2vAzvbGV8WS1X95nNLx?s=sh&p=a&iam=2
3. Deploy -> buka **Logs**

### LANGKAH 4 - Pairing nomor +60109044199 (1 menit)
Di Logs Railway akan muncul:
```
📱 Pairing Code untuk +60109044199:  4829-1394
```
Kamu buka HP nomor itu:
WhatsApp -> Titik 3 -> Perangkat Tertaut -> Tautkan perangkat -> Tautkan dengan nomor telepon -> masukkan 8 digit

Jika berhasil log jadi:
```
✅ Bot terhubung sebagai 60109044199:xxx@s.whatsapp.net
✅ Berhasil join grup
```

### LANGKAH 5 - Tes nyata
1. Buka web Vercel kamu -> Story HD -> upload video 10 detik -> dapat kode `AB12CD-XXXXX-XXXXX`
2. Buka grup `https://chat.whatsapp.com/E0x2vAzvbGV8WS1X95nNLx...` -> paste kode -> kirim
3. Tunggu 3-10 detik, bot akan balas dokumen HD

---

## Bantuan
Kalau stuck di langkah mana pun, kirim screenshot log / error ke saya. Kita lanjut pelan-pelan, satu langkah selesai baru ke next.
