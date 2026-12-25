// İK Seni Çağırıyor · sezon finalinin sonları (10. bölümde oynanır; bolum10.js bunları nodes'a yayar).
// Her sona bolum10.js'teki bir sonsöz düğümünden (s_*) gelinir; sonsöz oyuncunun büyük kararlarını adıyla anar.
// Kimlikler, adlar ve ödüller koleksiyon için korunur (e_hak, e_dugun, e_kafe, e_makro, e_imza, e_icra); e_eda ve e_yalniz yeni.
// Koşullar için bolum10.js başındaki nota bak.

export const sonlar = {
  e_hak: { end: 'klasik', ad: 'Hakkın Olan', set: 'resmi_daire', on: ['nermin', 'levent'], odul: { ad: 'Mavi Kordon' },
    ipucu: 'Masaya dolu gelir, kimseyi feda etmeden kalkarsan.',
    t: 'Sekiz brüt maaş, çıkış kodu dört ve tutanakta tek bir cümle: “İşveren, fesih gerekçesinin yeniden yapılanma olmadığını kabul etmiştir.” Hakan Bey imzalarken sana bakmıyor. Mavi kalemi geri vermiyorsun; cebine koyuyorsun. Nermin Hanım bunu görüyor, bir şey demiyor, nane şekerini çatırdatıyor. Adliyenin merdivenlerinde “İyi iş çıkardınız,” diyor, “az konuştunuz.” Ocakta Hakan Bey LinkedIn’de yeni bir maceraya yelken açtığını yazıyor; kapak fotoğrafı bir golf sahası. Kimse alkış atmıyor. Burcu Hanım kişisel adresinden tek cümlelik bir mail yolluyor: “Peçete için özür dilerim.” Sen bir sabah yeni bir turnikeden geçiyorsun. Işık yeşil yanıyor.' },

  e_dugun: { end: 'klasik', ad: 'Haziran On Dört', set: 'iskele', on: ['deniz'], odul: { ad: 'Kaktüs Çiçeği' },
    ipucu: 'Deniz’e her şeyi anlatır ve onu hiç bırakmazsan.',
    t: 'Haziranın on dördünde salonun avizesi yanıyor ya da yanmıyor, kimse fark etmiyor. Annen iki burgu bileziği takmış, baban kapıda herkese “Hadi,” diyor. Yusuf pastayı getiriyor; üstünde şekerden küçük bir kaktüs var. Eda ilk dansta ağlıyor, Sarp kravatını gevşetiyor. Nermin Hanım gelmiyor ama bir zarf yolluyor; içinde tek bir nane şekeri ve bir not: “Pahalı konuştunuz.” Bütçe bir saksıda, masanın ortasında. Pembe çiçeği çoktan döküldü, ama yanında yenisi var.' },

  e_kafe: { end: 'sapma', ad: 'Sıfırıncı Kat', set: 'kafe', on: ['yusuf', 'deniz'], odul: { ad: 'Siyah Önlük' },
    ipucu: 'Bir peçeteye evet der ve sözünün arkasında durursan.',
    t: 'Sıfırıncı Kat ocakta yeniden açılıyor. Tuğla duvar açıkta, tezgâh uzun, saat yine yedi dakika geri. Kapıda yeni bir yazı var: “Takım elbiseliye çay bedava.” İlk hafta dört kişi takım elbiseyle geliyor; ikisi Netra’dan. Yusuf herkese hâlâ “hocam” diyor, sana da. Askıda çay kavanozu dolup taşıyor. Bir sabah Kristal Kule’nin turnikesinden bir genç kutusuyla çıkıyor, karşıya geçiyor ve kapıda duraksıyor. Yusuf defteri açıyor. Sen çayı koyuyorsun.' },

  e_makro: { end: 'komik', ad: 'Pamuk2019', set: 'resmi_daire', on: ['hakan', 'kerem', 'levent'], odul: { ad: 'Kedi Şifresi' },
    ipucu: 'Küçük bir şifreyi kimseye vermez ve düşmanına bir çay ısmarlarsan.',
    t: 'Üç aylık danışmanlık sözleşmesinin ilk günü yirmi üçüncü kata ziyaretçi kartıyla giriyorsun. Turnike yeşil yanıyor; güvenlikteki çocuk bu kez sana bakıyor. Makroyu açtığında herkes ekrana eğiliyor. Şifreyi yazıyorsun, sonra kodun en altındaki satır okunuyor: “Bunu okuyan kişi bana bir çay borçlu.” O hafta masana yirmi üç çay geliyor. Birini Hakan Bey yolluyor, kâğıt bardakta, imzasız. Pamuk bunu görse gurur duyardı.' },

  e_imza: { end: 'buruk', ad: 'Sessiz İmza', set: 'iskele', on: [], odul: { ad: 'Netra Logolu Kalem' },
    ipucu: 'Bir gün yorulur ve susmanın karşılığını alırsan.',
    t: 'Dört maaş hesabına yatıyor. Gizlilik maddesi yüzünden bu hikâyeyi kimseye anlatamıyorsun; Deniz’e bile yarısını anlatıyorsun. Aralıkta altmış sözleşme iptal ediliyor ve Netra’nın bülteninde “rekor kapanış” yazıyor. Sen bir cumartesi sabahı Beşiktaş vapuruna biniyorsun, alt salonda, cam kenarında. Cebinde Netra logolu mavi bir kalem var. Kız Kulesi’nin önünde martılara simit atıyorsun. Kalemi denize atmıyorsun. Neden atmadığını bilmiyorsun.' },

  e_icra: { end: 'karanlik', ad: 'Ekran Görüntüsü', set: 'ev', on: ['deniz'], odul: { ad: 'Silinmiş Taslak' },
    ipucu: 'Hikâyeni herkese anlatır, masadan da kalkarsan.',
    t: 'Dava iki yıl sürüyor. İlk ay herkes seni destekliyor; üçüncü ay yalnızca Eda yazıyor. Kıdem tazminatın icra dosyasında bekliyor. Hakan Bey bir yıl sonra Netra’dan ayrılıyor, ama bunun seninle bir ilgisi olduğunu kimse söylemiyor. Bir gece telefonunda o taslak karşına çıkıyor, silinmiş öğelerde: “Peçeteyi kim koydu, biliyorum.” Haklıydın. Bütçe pencerenin önünde duruyor. Bir daha çiçek açmıyor.' },

  e_eda: { end: 'karanlik', ad: 'Kaynağı Belli', set: 'resmi_daire', on: ['eda'], odul: { ad: 'Vanilya Kokulu Fiş' },
    ipucu: 'Kazanmak için bir dostunun adını masaya koyarsan.',
    t: 'Kazandın. Sekiz maaş, kod dört, tutanakta o cümle. Netra’nın içinde ise başka bir tutanak tutuluyor: “Gizli bilgilerin üçüncü kişilerle paylaşılması.” Eda’nın altı yıllık kartı bir pazartesi sabahı turnikede kırmızı yanıyor. Burcu Hanım ona aynı peçete kutusunu itiyor; Eda almıyor. Aylar sonra Eda başka bir şirkette, başka bir bordroda işe başlıyor. Sana bir mesaj atıyor: “İyiyim. Kahvesi berbat.” Altında hiçbir emoji yok. Eda hep emoji koyardı.' },

  e_yalniz: { end: 'buruk', ad: 'Tek Kristal', set: 'ev', on: [], odul: { ad: 'Avizenin Kristali' },
    ipucu: 'Davayı kazanır ama Deniz’i yolda kaybedersen.',
    t: 'Hesabına para yatıyor. Kararı kimseye danışmadan verdiğin için kimseye anlatmak zorunda da değilsin. Deniz’in eşyaları bir cumartesi günü, sen evde yokken toplanıyor. Haziranda Cevdet Bey’in oğlu Murat daireye taşınıyor; sen Kadıköy’de daha küçük bir ev tutuyorsun. Avizenin kristali pencerenin önünde, Bütçe’nin yanında duruyor. Sabahları güneş vurunca duvara küçük bir gökkuşağı düşüyor. Ne zaman düşse aklına on dört Haziran geliyor.' }
};
