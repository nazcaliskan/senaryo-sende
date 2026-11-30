import { N } from './_ortak.js';

export default { id: 'masa', ad: 'Yanlış Masa', tur: 'Romantik komedi', sure: 'kısa bölüm · 3 dk', renk: '#f07aa0', set: 'bahce',
  ozet: 'Kuzeninin nişan kahvaltısı. Seni “Bekârlar” masasına oturtmuşlar, sağdıç da seni organizatör sanıyor. Üstelik yüzükler kayıp.',
  cast: { deniz: { ad: 'Deniz', renk: 0x2f5fa8, sac: 0x2a1c14, ek: ['kravat'] }, nermin: { ad: 'Nermin Teyze', renk: 0xb0567a, sac: 0x8a2a2a, ek: ['topuz'], ruj: 2, far: 2 } },
  start: 'n1', nodes: {
    n1: { on: ['nermin', 'deniz'], lines: [
      [N, 'Kuzeninin nişan kahvaltısı, Boğaz kıyısında bir bahçe. Oturma planında adını arıyorsun ve buluyorsun: “Masa 7: Bekârlar.” Planı kimin yaptığı belli.'],
      ['nermin', 'Aa, geldin mi yavrum! Seni bilerek o masaya koydum. Sağındaki çocuk mimar, solundaki diş hekimi. İkisi de anasına düşkün.'],
      [N, 'Masaya yürürken biri koluna dokunuyor. Lacivert ceketli, telaşlı bir adam.'],
      ['deniz', 'Organizasyondan mısınız? Ne olur evet deyin. Ben sağdıcım, yüzükler bendeydi ve yüzükler kayıp.']],
      ipucu: 'Küçük bir yalan seni iskeleye, dürüstlük Nermin Teyze’ye götürür.',
      choices: [['“Evet, organizasyondanım. Sakin olun, hallederiz.”', 'rol'], ['“Hayır, ben de davetliyim. Ama aramanıza yardım ederim.”', 'durust']] },
    rol: { set: 'iskele', mood: 'bahce', on: ['deniz'], lines: [
      [N, 'Yirmi dakikadır “organizatör” olarak ortalıkta dolaşıyorsun. Üç garsona talimat verdin, bir çiçekçiyi azarladın. Fena da gitmiyor. Yüzüklerin izi sizi iskeleye getirdi.'],
      ['deniz', 'Kutuyu en son burada çıkarmıştım, konuşmamı prova ederken. Sonra bir martı... Yok artık. Olamaz.'],
      [N, 'İskelenin babasında bir martı duruyor. Gagasında kadife bir kutu var. Size bakıyor.']],
      ipucu: 'Martılar pazarlığa açıktır.',
      choices: [['Martıya simit uzat, takas teklif et', 'e_dans'], ['Deniz’e gerçeği söyle: “Ben organizatör değilim. O martıyla da pazarlık edemem.”', 'e_itiraf']] },
    durust: { on: ['nermin', 'deniz'], lines: [
      [N, 'Birlikte masaların altına bakıyorsunuz. Tam o sırada arkanızda tanıdık bir ses yükseliyor.'],
      ['nermin', 'Aaa! Tanışmışsınız bile! Deniz oğlum, bu bizim yeğen. Yemek yapar, araba kullanır, üstelik burcu da seninkine uyuyor, baktırdım.'],
      ['deniz', 'Teyzeciğim, şu an bir yüzük krizinin ortasındayız, acaba...'],
      ['nermin', 'Yüzük mü? Maşallah, hemen yüzük konuşmaya başlamışsınız!']],
      ipucu: 'Nermin Teyze’nin çantasında beklenmedik bir şey var.',
      choices: [['Deniz’in koluna gir: “Teyze haklı. Gel, yüzüklere iskelede bakalım.”', 'e_liste'], ['Kaç: “Ben bir lavaboya gideyim.”', 'e_kac']] },
    e_dans: { end: 'klasik', ad: 'İskelede İlk Dans', set: 'iskele', mood: 'bahce', on: ['deniz'], odul: { ad: 'Yarım Simit' }, t: 'Martı simidi alıp kutuyu bırakıyor. Yüzükler törene otuz saniye kala yetişiyor. Nişan bitince Deniz seni iskelede buluyor: “Organizatör olmadığını garsonlardan öğrendim. Çiçekçi hâlâ senden korkuyor.” Bahçeden müzik geliyor. Elini uzatıyor. Kabul ediyorsun; ikiniz de dans etmeyi bilmiyorsunuz ve bu hiç sorun olmuyor.' },
    e_itiraf: { end: 'komik', ad: 'Dürüstlük Krizi', set: 'iskele', mood: 'bahce', on: ['deniz'], odul: { ad: 'Islak Konuşma Kâğıdı' }, t: 'İtirafının tam ortasında martı havalanıyor. Deniz bir sana bir martıya bakıyor, sonra ceketini çıkarıp iskeleden denize atlıyor. Yüzükleri kurtarıyor, konuşmasını ıslak gömlekle yapıyor ve bütün bahçe onu ayakta alkışlıyor. Konuşmanın sonunda bardağını sana kaldırıyor: “Ve bana hayatımın en pahalı yalanını söyleyen sahte organizatöre.”' },
    e_liste: { end: 'sapma', ad: 'Nermin Teyze’nin Defteri', mood: 'disko', on: ['nermin', 'deniz'], odul: { ad: 'Çöpçatan Defteri' }, t: 'İskeleye yürürken Nermin Teyze çantasından kalın bir defter çıkarıyor. İçinde mahalledeki bütün bekârların burçları, meslekleri ve annelerinin huyları yazıyor. Deniz defteri karıştırırken duruyor: “Teyze, bu bir veri tabanı. Bununla şirket kurulur.” Altı ay sonra üçünüz bir çöpçatanlık uygulamasının ortağısınız. Romantik komedi bitti; yeni sezon bir girişim hikâyesi. Yüzükler mi? Martı onları hâlâ iade etmedi.' },
    e_kac: { end: 'buruk', ad: 'Yanlış Zaman', set: 'iskele', mood: 'gece', on: [], odul: { ad: 'Cevaplanmamış Mesaj' }, t: 'Lavabo bahanesiyle bahçeden çıkıp eve dönüyorsun. Akşam telefonuna bilinmeyen bir numaradan mesaj geliyor: “Yüzükleri bir martıda bulduk. Sen olsan daha çabuk bulurduk. Deniz.” Numaranı kimin verdiğini tahmin etmek zor değil. Cevap yazıp yazmamak ise sana kalmış. Ekran kararıyor.' } } };
