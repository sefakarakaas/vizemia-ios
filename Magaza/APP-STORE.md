# App Store kaydı — VizeMia

App Store Connect'e girilecek metinler ve cevaplar. Alanların sırası App Store
Connect'teki sırayla aynı. Karakter sınırları parantez içinde.

## 1. Uygulama bilgileri (App Information)

| Alan | Değer |
|---|---|
| Ad (30) | VizeMia |
| Alt başlık (30) | Vize başvurusu ve takibi |
| Paket kimliği | com.vizemia.app |
| Birincil dil | Türkçe |
| Birincil kategori | Seyahat (Travel) |
| İkincil kategori | İş (Business) |
| İçerik hakları | Üçüncü taraf içeriği yok → "No" |

## 2. Fiyat ve bulunabilirlik

- Fiyat: **Ücretsiz**.
- Ülkeler: yalnız **Türkiye** (müşteriler ve hizmet Türkiye'de; istenirse sonra genişletilir).

## 3. Gizlilik (App Privacy)

- Gizlilik politikası adresi: https://vizemia.com/gizlilik.html
- **Takip (tracking): Hayır.** Reklam yok, analiz aracı yok, veri üçüncü tarafa satılmıyor.
- "Veri topluyor musunuz?" → **Evet**. Aşağıdakilerin hepsi için:
  - Amaç: yalnız **Uygulama işlevi (App Functionality)**.
  - Kimliğe bağlı mı: **Evet** (başvuruyla eşleşiyor).
  - Takip için mi: **Hayır**.

| Apple'daki tür | Neden |
|---|---|
| İletişim bilgisi → Ad | Başvuru / "Sizi arayalım" ve destek formu |
| İletişim bilgisi → E-posta adresi | Aynı formlar |
| İletişim bilgisi → Telefon numarası | Aynı formlar |
| Hassas bilgi → *işaretlenmez* | Pasaport numarası, doğum tarihi "Diğer veri" sayılır |
| Diğer veri → Diğer veri türleri | Pasaport no, T.C. kimlik no, doğum tarihi, seyahat tarihi (vize başvurusu için) |
| Kullanıcı içeriği → Diğer kullanıcı içeriği | Destek mesajı, müşteri formu cevapları |
| Kullanıcı içeriği → Fotoğraflar veya videolar | Çalışan ekranında başvuruya eklenen evrak fotoğrafı |
| Tanımlayıcılar → Cihaz kimliği | Anlık bildirim jetonu (yalnız bildirim açılırsa) |

Toplanmayanlar: konum, kişiler (pasaport kontrolünde fotoğraf yalnız telefonda
okunur, gönderilmez), sağlık, finans, tarama geçmişi,
arama geçmişi, kullanım verisi, tanı verisi.

## 4. Yaş sınırı (Age Rating)

Bütün sorulara **Hayır / Yok**. Sonuç: **4+**.
(Kumar, şiddet, cinsellik, sınırsız web erişimi, kullanıcılar arası sohbet yok.)

## 5. Sürüm 1.0 sayfası

**Tanıtım metni (170)**

```
Vize başvurunuzu telefonunuzdan yapın, takip kodunuzla sürecin hangi aşamada olduğunu görün; durum değişince bildirim alın.
```

**Açıklama (4000)**

```
VizeMia, vize başvurusunu baştan sona kolaylaştırır. Hangi ülkeye gideceğinizi seçin, gerekli evrakı ve süreci öğrenin, başvurunuzu bırakın; danışmanınız sizi arasın.

BAŞVURU
• Ülke ve vize türüne göre başvuru formu
• "Sizi arayalım": size uygun gün ve saati seçin
• Schengen ülkeleri, İngiltere, ABD ve daha fazlası için ülke rehberleri

TAKİP
• Takip kodu ve pasaport numaranızla başvurunuzun durumunu görün
• "Beni unutma" ile uygulama başvurunuzu hatırlar; açtığınızda sizi adınızla karşılar
• Aşama değişince bildirim: evrak, randevu, konsolosluk, sonuç

BİLGİ
• Güncel vize harçları ve döviz kurları
• Sık sorulan sorular ve blog yazıları
• Destek formu ve iletişim bilgileri

GÜVENLİK
• Takip bilgileriniz yalnız telefonunuzun Anahtar Zinciri'nde saklanır; "Beni unut" ile silinir
• Reklam yok, sizi izleyen analiz aracı yok

VizeMia danışmanları için: çalışan girişiyle talepler, takvim, başvurular, kasa ve müşteri iletileri tek ekranda.
```

**Anahtar kelimeler (100)** — virgülle, boşluksuz:

```
vize,schengen,vize başvurusu,vize takip,randevu,konsolosluk,pasaport,harç,seyahat,ingiltere,abd
```

**Destek adresi:** https://vizemia.com/destek.html
**Pazarlama adresi:** https://vizemia.com
**Telif hakkı:** 2026 VizeMia

**Ekran görüntüleri:** 6,9 inç (1320 × 2868) — GitHub'da **Ekran görüntüleri**
işini "App Store görüntüleri" kutusu işaretli çalıştırın; dosyalar işin
sayfasında `ekran-goruntuleri`. 3–10 tane yüklenir; önerilen sıra: Ana sayfa,
Takip (süreç), Başvur, Harç & Kur, Ülke rehberi, Ekip ana sayfası.
(6,9 inç yüklenince küçük ekranlar için ayrıca görüntü istenmez.)

## 6. İnceleme bilgileri (App Review Information)

**Giriş gerekiyor:** Evet.

| | |
|---|---|
| Kullanıcı adı | `inceleme` |
| Şifre | `VizeMia-Demo-2026` |

**Notlar** (İngilizce; inceleme ekibi için):

```
VizeMia is the official app of VizeMia, a visa consultancy in Turkey (vizemia.com).

Customer features need no account: browse country guides, fees and FAQ, submit a callback/application request (Başvur tab), and track an application with a tracking code and passport number (Takip tab).

Staff area: Daha (More) tab → "Çalışan girişi" (Staff login). Staff accounts are created by the company administrator; there is no public sign-up, so no account deletion flow is needed. For review, please use:
  Username: inceleme
  Password: VizeMia-Demo-2026
This demo account opens the staff screens with sample data only (no real customer data, nothing is written to our database).

Notifications: customers receive a notification when their application status changes; staff receive notifications for new requests and cash-desk events.
The camera is used only in staff screens: to attach document photos to an application, and to read a passport's machine-readable zone on the device (that photo is not uploaded).
```

**İletişim:** ad, telefon ve e-posta App Store Connect'te sizin bilgileriniz.

## 7. Şifreleme (Export Compliance)

`ITSAppUsesNonExemptEncryption = NO` uygulamada tanımlı; soru sorulmaz.
(Yalnız HTTPS kullanılıyor.)

## 8. Gönderme

1. Sürüm sayfasında **Derleme (Build)** → TestFlight'a yüklenen son derlemeyi seçin.
2. Sürüm yayını: "Onaydan sonra elle yayınla" önerilir (kontrol sizde kalır).
3. **İncelemeye gönder (Add for Review → Submit)**. İnceleme genelde 1–3 gün.
