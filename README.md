# BSM447 Mobil Uygulama Geliştirme – Dönem Ödevi

## 1. Öğrenci ve Proje Bilgileri

| Bilgi | Açıklama |
|---|---|
| Öğrenci Numarası | B231210384 |
| Ad Soyad | Hamide Yortanlı |
| Öğretim Türü | 2. Öğretim |
| Konu ve Varyant | K16 – Satranç Liderleri / d – Günlük (`daily`) |
| API Adresi | https://api.chess.com/pub/leaderboards |
| Ek Kural | 4 – Silerken Onay |
| Kalıcı Veri Yöntemi | AsyncStorage (`@react-native-async-storage/async-storage`) |

## 2. Uygulama Hakkında

Bu proje, React Native ve Expo kullanılarak geliştirilmiş günlük satranç liderlik tablosu uygulamasıdır. Chess.com Public API üzerinden günlük (`daily`) liderlik verilerini alır. Kullanıcıların oyuncuları incelemesine, aramasına ve kaydedilenler listesine eklemesine olanak tanır.

### 2.1. Günlük Liderler Ekranı

- Chess.com Public API üzerinden günlük (`daily`) liderlik verilerini çeker.
- Oyuncuların sıralama (`rank`), profil fotoğrafı (`avatar`), kullanıcı adı (`username`) ve puan (`score`) bilgilerini gösterir.
- Oyuncular `FlatList` ile listelenir.
- Arama alanı üzerinden oyuncu adı/kullanıcı adına göre filtreleme yapılabilir.
- Arama büyük/küçük harfe duyarsızdır.
- `✕` düğmesi arama alanını temizler.

### 2.2. Oyuncu Detay Ekranı

Seçilen oyuncunun detay ekranında aşağıdaki bilgiler gösterilir:

- Oyuncu adı (`name`)
- Unvanı (`title`)
- Ülke kodu (`country`) ve bayrak emojisi
- Puan değişim yönü (`trend_score.direction`)
- Chess.com profil bağlantısı (`Linking.openURL`)
- Oyuncuyu kaydetme / kaydedilenlerden çıkarma işlemi

### 2.3. Kaydedilenler Ekranı

- Kaydedilen oyuncular listelenir.
- Oyuncu bilgileri ve puanları görüntülenir.
- Oyuncu satırına dokunularak detay ekranı açılır.
- Kayıtlar AsyncStorage kullanılarak cihazda kalıcı olarak saklanır.
- Uygulama kapatılıp yeniden açıldığında kayıtların korunması amaçlanır.
- Kaydedilenlerden çıkarma işleminden önce onay penceresi gösterilir.

## 3. Uygulama Ekran Görüntüleri

Aşağıdaki üç görsel aynı satırda yan yana gösterilmiştir.

<table>
  <tr>
    <td align="center" width="33%">
      <strong>Günlük Liderler</strong><br/>
      <img src="./screenshots/liderler.png" width="100%" alt="Günlük Liderler ekranı"/>
    </td>
    <td align="center" width="33%">
      <strong>Oyuncu Detay</strong><br/>
      <img src="./screenshots/detay.png" width="100%" alt="Oyuncu Detay ekranı"/>
    </td>
    <td align="center" width="33%">
      <strong>Kaydedilenler</strong><br/>
      <img src="./screenshots/kaydedilenler.png" width="100%" alt="Kaydedilenler ekranı"/>
    </td>
  </tr>
</table>

## 4. Uygulanan Ek Kural: Ek Kural 4 – Silerken Onay

Kaydedilen bir oyuncu silinmek istendiğinde `Alert.alert` ile **“Emin misiniz?”** onay penceresi gösterilir.

- **Vazgeç:** Silme işlemi iptal edilir ve oyuncu kayıtlı kalır.
- **Sil:** Oyuncu kaydedilenler listesinden çıkarılır.

## 5. Kullanılan Teknolojiler

- React Native
- Expo
- JavaScript
- React Navigation
- Stack Navigator ve Bottom Tab Navigator
- FlatList
- AsyncStorage
- Chess.com Public API
- Expo EAS Build

## 6. APK

Android APK, Expo EAS Build kullanılarak oluşturulmuştur.

[APK / EAS Build sayfasını aç](https://expo.dev/accounts/hamideyortanli/projects/bsm447-odev-b231210384/builds/c8c27d5e-5706-46a2-a93b-0fa7dbc25dcf)

## 7. Tanıtım Videosu

[Google Drive – Uygulama Tanıtım Videosu](https://drive.google.com/drive/folders/1WoqKxArCT0fUf1YlqYgpEJm16Jx65MNd)

## 8. Kurulum ve Çalıştırma

### Gereksinimler

- Node.js
- npm
- Expo

### Bağımlılıkları yükleme

```bash
npm install
```

### Uygulamayı başlatma

```bash
npx expo start
```

## 9. Kalıcı Veri Yönetimi

Uygulamada kaydedilen oyuncuların bilgileri `@react-native-async-storage/async-storage` kütüphanesi kullanılarak cihazın yerel depolama alanında saklanır.

---

**Ders:** BSM447 – Mobil Uygulama Geliştirme  
**Ödev:** Dönem Ödevi  
**Öğrenci:** B231210384 – Hamide Yortanlı
