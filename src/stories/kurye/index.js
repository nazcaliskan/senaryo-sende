import { bolum1, cast as cast1 } from './bolum1.js';
import { bolum2, cast as cast2 } from './bolum2.js';
import { bolum3, cast as cast3 } from './bolum3.js';
import { bolum4, cast as cast4 } from './bolum4.js';
import { bolum5, cast as cast5 } from './bolum5.js';
import { bolum6, cast as cast6 } from './bolum6.js';
import { bolum7, cast as cast7 } from './bolum7.js';
import { bolum8, cast as cast8 } from './bolum8.js';
import { bolum9, cast as cast9 } from './bolum9.js';
import { bolum10, cast as cast10 } from './bolum10.js';
import { sonlar } from './sonlar.js';

// Dört Dakikada Kapındayım · sezonluk dizi. Kanon: docs/KURYE_KANON.md
// Lokanta mutfağı 'kafe', müşteri kapıları ve merdivenler 'apartman', ev 'ev', yollar 'sokak', Kapıda ofisi 'ofis',
// hastane 'hastane', SGK ve karakol 'resmi_daire', Karaköy buluşmaları 'iskele', karşıya geçiş 'vapur'.
export default { id: 'kurye', ad: 'Dört Dakikada Kapındayım', kategori: 'gundelik', tur: 'Gündelik hayat · dram · komedi', sure: 'sezonluk dizi · 10 bölüm', renk: '#f07a2a', set: 'sokak',
  ozet: 'Motokuryesin, kaydını dondurduğunu annen bilmiyor, puanını bir algoritma tutuyor ve uygulama her imkânsız siparişte “Hadi şampiyon!” diye bağırıyor.',
  cast: {
    anne: { ad: 'Annen', renk: 0x6a5a7a, sac: 0x3a2a1c, ek: ['topuz'] },
    cemo: { ad: 'Cemo', renk: 0x2a3a5a, sac: 0x1a1410, ek: ['biyik', 'ceket'] },
    volkan: { ad: 'Volkan', renk: 0xb02a2a, sac: 0x2a1c14, ek: ['ceket'] },
    cengiz: { ad: 'Cengiz', renk: 0x5a5a6a, sac: 0x2a2018, ek: ['kravat'] },
    ali: { ad: 'Ali', renk: 0x4a5a3a, sac: 0x1a1410, ek: [] },
    nazmi: { ad: 'Nazmi Usta', renk: 0xe8e4dc, sac: 0xa8a49c, ek: ['onluk', 'biyik'] },
    tuba: { ad: 'Tuba', renk: 0x8a4a6a, sac: 0x5a2a14, ek: ['uzun', 'onluk'] },
    saadet: { ad: 'Saadet Hanım', renk: 0x5a6a8a, sac: 0xd8d6d0, ek: ['topuz'], ruj: 1 },
    mert: { ad: 'Mert', renk: 0x3a5a4a, sac: 0x3a2a1a, ek: [] },
    selin: { ad: 'Selin', renk: 0x4a8a8a, sac: 0x1a1410, ek: ['uzun'] },
    burak: { ad: 'Burak Bey', renk: 0xd0d4dc, sac: 0x2a2018, ek: ['kravat', 'ceket'] },
    hulya: { ad: 'Hülya Komiser', renk: 0x2a2a3a, sac: 0x3a2214, ek: ['topuz', 'ceket'] }
  },
  iliskiler: {
    mert: { ad: 'Mert' }, selin: { ad: 'Selin' },
    anne: { ad: 'Annen', tur: 'guven' }, cemo: { ad: 'Cemo', tur: 'guven' }, saadet: { ad: 'Saadet Hanım', tur: 'guven' },
    puan: { ad: 'Kapıda Puanın', tur: 'guven' }
  },
  deliller: {
    sms: { ad: 'Sahte mesaj', t: 'Saadet Hanım’ın telefonunda “e-Devlet hesabınız askıya alındı” diye yazım hatalı bir mesaj ve bir bağlantı. Biri bu telefonu hedef almış.' },
    dolap_notu: { ad: 'Buzdolabındaki not', t: '“Savcı Kemal Bey. Kimseye söyleme. Çarşamba banka, büyük para. Perşembe saat üç. Altınlar da. Görevli gelecek. Şifre: Ankara.”' },
    zarf: { ad: 'Banka zarfı', t: 'Saadet Hanım çarşamba sabahı Şişli’deki şubeden dört yüz bin lira nakit çekti. Memur üç kez “Emin misiniz” diye sordu. Ertesi gün saat üçte “kurye kılığında bir görevli” alacak.' },
    altin: { ad: 'Ankara', t: 'Saadet Hanım zarfı ve Rauf’un yirmi dokuz bileziğini sana uzattı, “Ankara” dedi. Dolandırıcılar ona görevlinin kurye kılığında geleceğini söylemiş: kurbanın gözünde her kurye görevli olabilir.' },
    liste: { ad: 'Çöpteki liste', t: 'Annenin Kapıda plazasında çöpte bulduğu tablo: “Topluluk Katılımı Yüksek Kuryeler. Devre Dışı Bırakma Önceliği.” Birinci sırada Cemal D., üstü çizili. Senin adın da bir yerde, bir kalem darbesinin ucunda.' },
    telegram: { ad: 'VIP Özel Teslimat', t: 'Volkan’ın Telegram kanalı: on iki kurye, bir yılda altı “paket”, her kurbana bir şehir şifresi. Son iş: “Perşembe 14.40. Kurtuluş. Sarı apartman, kat 4. Şifre Ankara. Paketi Feriköy Mezarlığı yanında gri araca ver.”' },
    toplanti: { ad: 'Aile toplantısı', t: 'Burak’la görüşmenin kırk iki dakikalık kaydı: “Bana ikinci halkayı lazım. Kim konuşuyor, kim örgütlüyor. Salı gecesi toplanıyorlarmış, oradan isimleri istiyorum.”' },
    kayit: { ad: 'On dört dakika', t: 'Mert’in ve polisin cihazıyla alınan kayıt: “Savcı Kemal” on dört dakika iki saniye konuşuyor, sahte bir sicil numarası sayıyor, arkada bir metrobüs anonsu. Kibar ses bir metinmiş.' }
  },
  // Sonlar 10. bölümde (sonlar.js): e_ayni_yagmur, e_yedinci, e_nobet (klasik), e_mahalle (sapma), e_kapicik (komik), e_bes_yildiz (karanlık), e_kayit (buruk).
  sonlar,
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    { ad: 'Dört Virgül Sekiz Yedi', ...bolum1, cast: cast1 },
    { ad: 'Kapıya Bırakıldı', ...bolum2, cast: cast2 },
    { ad: 'Bir Yıldız', ...bolum3, cast: cast3 },
    { ad: 'Yağmur Primi', ...bolum4, cast: cast4 },
    { ad: 'Savcılıktan Gelen Kurye', ...bolum5, cast: cast5 },
    { ad: 'Bağımsız İş Ortağı', ...bolum6, cast: cast6 },
    { ad: 'Kırmızı Ceket', ...bolum7, cast: cast7 },
    { ad: 'Uygulamayı Kapat', ...bolum8, cast: cast8 },
    { ad: 'Kontrollü Teslimat', ...bolum9, cast: cast9 },
    { ad: 'Son Teslimat', ...bolum10, cast: cast10 }
  ] }] };
