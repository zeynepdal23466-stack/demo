# ZEZZDA Kafe

ZEZZDA, kahve ve tatlıları keşfetmeye yönelik çok sayfalı, mobil uyumlu bir kafe vitrini projesidir. Menüde içecekler, tatlılar ve termoslar bulunur; dört soruluk eşleşme aracı kahve yanına tatlı önerir.

- **Canlı site:** https://zeynepdal23466-stack.github.io/demo/
- **GitHub deposu:** https://github.com/zeynepdal23466-stack/demo

## Sayfalar ve özellikler

- **Ana sayfa:** Öne çıkan ürünler ve menüye/eşleşme aracına kısa yollar.
- **Menü:** Kategori filtreleri, anlık arama ve ürün görselini yakından inceleme.
- **Tatlı eşleşmesi:** Dört adımlı tercih testi ve iki ürün önerisi.
- **Mağazalar, Hakkımızda, İletişim:** Marka tanıtımı, örnek mağaza bilgisi ve doğrulamalı demo formu.

İletişim formu mesajı yalnızca tarayıcının `localStorage` alanına kaydeder; e-posta göndermez. Mağaza bilgileri ve iletişim adresi demo amaçlıdır.

## Teknolojiler ve klasör yapısı

HTML5, harici CSS3 (Grid/Flexbox ve medya sorguları) ve vanilla JavaScript kullanılmıştır. Ürünler JavaScript nesnelerinden oluşan bir dizide tutulur; arama, filtre, quiz, görsel yakınlaştırma, mobil menü ve form doğrulama DOM olaylarıyla çalışır.

```text
index.html, menu.html, kesfet.html, magazalar.html, hakkimizda.html, iletisim.html
css/style.css
js/script.js
images/
screenshots/
```

## Yerelde çalıştırma

Klasörü VS Code'da açıp Live Server ile `index.html` dosyasını çalıştırın. Alternatif olarak proje kökünde `python3 -m http.server 8000` komutunu çalıştırıp `http://localhost:8000` adresini açın.

## Ekran görüntüleri

**Ana sayfa — masaüstü**

![ZEZZDA ana sayfasının masaüstü görünümü](screenshots/ana-sayfa-masaustu.png)

**Ana sayfa — mobil**

![ZEZZDA ana sayfasının mobil görünümü](screenshots/ana-sayfa-mobil.png)

## Kaynaklar ve katkı

- Sayfa fotoğrafları: [Unsplash](https://unsplash.com/); kullanılan görsel adresleri HTML dosyalarında yer alır.
- Yazı tipleri: [Google Fonts](https://fonts.google.com/) — DM Sans ve Playfair Display.
- `images/` klasöründeki ürün görselleri proje için sağlanan/seçilen yerel görsellerdir.
- HTML, CSS ve JavaScript geliştirme/düzenleme, hata ayıklama ve bu dokümantasyonun hazırlanmasında Copilot yapay zekâ desteği kullanılmıştır. Ürün ve fiyat tercihleri kullanıcı yönlendirmeleriyle belirlenmiş, proje tarayıcıda kontrol edilmiştir.
