# 📸 PANDUAN IMAGE PLACEHOLDER REPLACEMENT

## Overview

Website sudah siap dengan placeholder images. Berikut adalah panduan lengkap untuk mengganti placeholder dengan gambar asli Anda.

---

## 1. STRUKTUR FOLDER IMAGE

```
WEBSITESAEONLY/
├── assets/
│   └── images/
│       ├── logo.svg ✓ (sudah ada)
│       ├── hero-bg.svg ✓ (sudah ada)
│       ├── qurban-main.svg ✓ (sudah ada)
│       ├── product-aqiqah.jpg ← GANTI INI
│       ├── product-qurban.jpg ← GANTI INI
│       ├── product-supply.jpg ← GANTI INI
│       ├── qurban-product.jpg ← GANTI INI
│       └── supply-hero.jpg (optional)
```

---

## 2. GAMBAR YANG PERLU DIGANTI

### **PRIORITAS 1: WAJIB (4 files)**

| No  | Nama File            | Ukuran    | Lokasi di Website                            | Format  |
| --- | -------------------- | --------- | -------------------------------------------- | ------- |
| 1   | `product-aqiqah.jpg` | 400×300px | Card Aqiqah (3 produk unggulan)              | JPG/PNG |
| 2   | `product-qurban.jpg` | 400×300px | Card Qurban (3 produk unggulan)              | JPG/PNG |
| 3   | `product-supply.jpg` | 400×300px | Card Supply (3 produk unggulan)              | JPG/PNG |
| 4   | `qurban-product.jpg` | 600×500px | Main image Qurban (dengan badge FREE BETINA) | JPG/PNG |

### **PRIORITAS 2: OPSIONAL (1 file)**

| No  | Nama File         | Ukuran    | Lokasi di Website           | Format  |
| --- | ----------------- | --------- | --------------------------- | ------- |
| 5   | `supply-hero.jpg` | 600×400px | Supply section (side image) | JPG/PNG |

---

## 3. CARA MENGGANTI GAMBAR

### **Method A: Via File Explorer (MUDAH)**

1. **Open File Explorer**
   - Buka: `e:\PANDIRAAGENCY\SAE-AQIQAH\SAE_AQIQAH RESULT\WEBSITESAEONLY\assets\images\`

2. **Copy Gambar Anda**
   - Siapkan gambar dengan nama yang sesuai (lihat tabel di atas)
   - Pastikan format: JPG atau PNG

3. **Paste ke Folder**
   - Gambar lama akan ditimpa dengan gambar baru
   - Browser otomatis akan load gambar baru

### **Method B: Via Command Line (CEPAT)**

```powershell
# Copy gambar dari source ke destination
Copy-Item "C:\Path\To\Your\product-aqiqah.jpg" "e:\PANDIRAAGENCY\SAE-AQIQAH\SAE_AQIQAH RESULT\WEBSITESAEONLY\assets\images\"

# Copy beberapa file sekaligus
$sourceFolder = "C:\Your\Images\Folder"
$destFolder = "e:\PANDIRAAGENCY\SAE-AQIQAH\SAE_AQIQAH RESULT\WEBSITESAEONLY\assets\images"

Copy-Item "$sourceFolder\product-*.jpg" $destFolder -Force
Copy-Item "$sourceFolder\qurban-product.jpg" $destFolder -Force
```

---

## 4. REKOMENDASI GAMBAR

### **Untuk Product Cards (400×300px)**

- Produk Aqiqah: Gambar kambing, daging, atau hasil masakan
- Produk Qurban: Gambar kambing berkualitas atau proses qurban
- Produk Supply: Gambar daging segar atau steaks

### **Untuk Qurban Main Image (600×500px)**

- Gambar kambing jantan yang bagus
- Atau hasil dokumentasi proses qurban
- Harus eye-catching dengan badge "FREE BETINA!" overlay

### **Best Practices**

✓ Gunakan gambar berkualitas tinggi (minimal 300 DPI untuk print)  
✓ Crop ke ukuran yang tepat sebelum upload  
✓ Gunakan format JPG untuk foto (lebih kecil), PNG untuk grafis  
✓ Pasang watermark jika perlu melindungi hak cipta

---

## 5. IMAGE LOADING SYSTEM

### **Fitur Otomatis**

Website sudah dilengkapi dengan sistem image loading yang sophisticated:

#### **✓ Retry Logic**

- Gambar yang gagal load akan dicoba lagi otomatis 1 kali
- Jika masih gagal, tampilkan emoji fallback (🐐 🐑 🥩)

#### **✓ Error Fallback**

```
Jika gambar tidak ditemukan:
- Product Card Aqiqah → Tampil emoji 🐐
- Product Card Qurban → Tampil emoji 🐑
- Product Card Supply → Tampil emoji 🥩
- Qurban Main Image → Tampil emoji 🐐
```

#### **✓ Lazy Loading** (Optional)

- Gambar hanya di-load saat masuk viewport
- Menghemat bandwidth

#### **✓ Error Logging**

- Semua error image akan di-log di console browser
- Memudahkan debugging jika ada masalah

---

## 6. TESTING SETELAH UPLOAD GAMBAR

### **Di Browser (F12 atau Ctrl+Shift+I)**

1. **Console Check**

   ```javascript
   // Lihat apakah ada error messages
   // Filter: Errors
   // Cari: "Image failed to load"
   ```

2. **Network Check**

   ```javascript
   // Tab Network > Images
   // Pastikan semua gambar status 200 (sukses)
   // Bukan 404 (not found)
   ```

3. **Visual Check**
   - Reload halaman (Ctrl+F5 hard refresh)
   - Verifikasi gambar tampil di semua lokasi
   - Check responsive design (resize window ke mobile)

---

## 7. TROUBLESHOOTING

### **Gambar Tidak Tampil**

**Masalah:** Gambar masih tampil emoji  
**Solusi:**

1. Cek nama file → harus persis seperti di tabel di atas (case-sensitive di Linux!)
2. Cek path → pastikan di folder `assets/images/`
3. Cek format → pastikan JPG atau PNG
4. Hard refresh browser: `Ctrl+Shift+Delete` → Clear cache → Refresh

### **Gambar Pixelated/Pecah**

**Masalah:** Gambar buram atau tidak jernih  
**Solusi:**

1. Ukuran file terlalu kecil → resize gambar ke ukuran yang benar
2. Kompresi berlebihan → re-export dengan quality lebih tinggi
3. Check di console → pastikan gambar load dengan ukuran yang benar

### **Gambar Load Lambat**

**Masalah:** Halaman load lama  
**Solusi:**

1. Kompresi gambar dengan tools seperti TinyPNG.com
2. Gunakan format WebP untuk gambar modern
3. Maksimal ukuran file: 1-2 MB per gambar
4. Pertimbangkan CDN jika website public

---

## 8. FILE YANG SUDAH DIUPDATE

✓ **index.html** - Updated image src paths  
✓ **js/script.js** - Added `initializeImageLoading()` dengan retry logic  
✓ **assets/images/** - Created placeholder PNG files

---

## 9. AUTOMATIC IMAGE LOADING CODE

JavaScript sudah handle:

```javascript
initializeImageLoading() // Auto-called on page load
  ├─ Retry failed images (max 2x)
  ├─ Lazy load images (Intersection Observer)
  ├─ Fallback to emoji if all retries fail
  └─ Log errors to console for debugging
```

Tidak perlu manual config!

---

## 10. QUICK START CHECKLIST

- [ ] 1. Siapkan 4 gambar (product-aqiqah.jpg, product-qurban.jpg, product-supply.jpg, qurban-product.jpg)
- [ ] 2. Resize ke ukuran yang benar (product cards: 400×300px, qurban main: 600×500px)
- [ ] 3. Compress gambar (max 500KB each)
- [ ] 4. Copy ke folder `assets/images/`
- [ ] 5. Open browser: `index.html`
- [ ] 6. Hard refresh: `Ctrl+Shift+Delete` atau `Ctrl+Shift+R`
- [ ] 7. Check console (F12) untuk errors
- [ ] 8. Test responsive design (resize window)
- [ ] 9. Done! ✓

---

**Selamat! Website Anda sekarang siap untuk display gambar produk yang menawan! 🎉**
