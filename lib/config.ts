// lib/config.ts — tek veri kaynağı
const CONFIG = {
  marka: "Pazar Bakery",
  slogan: "daily baked goods",
  sehir: "Ankara, Çankaya",
  telefon: "0553 632 37 17",
  whatsapp: "905536323717",
  adres: "Aziziye Mah. Piyade Sokak 15/C, Çankaya / Ankara",
  saat: "Pazar 08:00–16:00 | Diğer günler 08:00–19:00 | Salı kapalı",
  ctaLink: "https://www.yemeksepeti.com/restaurant/a4xj/pazar-brunch-and-bakery",
  ctaMetin: "Sipariş Ver",
  instagram: "https://www.instagram.com/pazarbakery",
  instagramHandle: "@pazarbakery",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3061.40933327474!2d32.85090757618169!3d39.88746678768184!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d34ff6fb13c7bd%3A0x5a8137016dffb9e3!2sPazar%20Bakery!5e0!3m2!1str!2str!4v1779630474254!5m2!1str!2str",
  googleMapsUrl: "https://maps.app.goo.gl/kZL3vpGsnsR4keBB7",

  hero: {
    slaytlar: [
      {
        gorsel: "/medya/hero/hero-1.webp",
        etiket: "her sabah",
        baslik: "Yeni Bir\nBaşlangıç",
        altMetin: "Fırından yeni çıkmış, sizi bekliyor.",
      },
      {
        gorsel: "/medya/hero/hero-2.webp",
        etiket: "taze & sıcak",
        baslik: "Hamurun\nSesi Var",
        altMetin: "Sevgiyle yoğruldu, sizin için.",
      },
      {
        gorsel: "/medya/hero/hero-3.webp",
        etiket: "pazar'ın favorisi",
        baslik: "Komşunuzun\nFırını",
        altMetin: "Ankara'nın kalbinde, piyade sokağında.",
      },
      {
        gorsel: "/medya/hero/hero-4.webp",
        etiket: "bugün ne pişirdik?",
        baslik: "Vitrine\nGöz Atın",
        altMetin: "Her gün farklı, hep taze.",
      },
    ],
    daireyazi: "Menüyü\nGör",
  },

  karsılama: {
    baslik: "Pazar sabahının",
    baslikVurgu: "tadı burada.",
    paragraf: [
      { metin: "Her gün erken kalkarız —", stil: "normal" },
      { metin: " çünkü güzel şeyler ", stil: "normal" },
      { metin: "sabaha karşı", stil: "italic-brown" },
      { metin: " şekillenir.", stil: "normal" },
      { metin: " Hamurun kokusu yayılırken biz zaten buradayız.", stil: "bold" },
      { metin: " Pazar Bakery; ", stil: "normal" },
      { metin: "Ankara'nın kalbinde", stil: "italic-green" },
      { metin: ", piyade sokağında,", stil: "normal" },
      { metin: " her sabah ", stil: "normal" },
      { metin: "taze", stil: "italic-brown" },
      { metin: " bir şeyler sunar.", stil: "normal" },
    ],
    gorselSayisi: 9,
  },

  dailyBakedGoods: {
    satirlar: [
      { kelime: "daily", gorselKlasor: "/medya/daily/", prefix: "daily", gorselSayisi: 6, gorselTaraf: "sag" as const },
      { kelime: "baked", gorselKlasor: "/medya/baked/", prefix: "baked", gorselSayisi: 7, gorselTaraf: "sol" as const },
      { kelime: "goods", gorselKlasor: "/medya/goods/", prefix: "goods", gorselSayisi: 6, gorselTaraf: "sag" as const },
    ],
  },

  sosyalMedya: {
    baslik: "Vitrinimize",
    baslikVurgu: "bakın.",
    altBaslik: "Her gün yeni bir şey pişiyor — takipte kalın.",
    handle: "@pazarbakery",
    instagramUrl: "https://www.instagram.com/pazarbakery",
    videolar: [
      { dosya: "/medya/sosyal-medya/video-1.mp4", baslik: "bagel sandwich but without bagel" },
      { dosya: "/medya/sosyal-medya/video-2.mp4", baslik: "crème brûlée" },
      { dosya: "/medya/sosyal-medya/video-3.mp4", baslik: "a weekly" },
      { dosya: "/medya/sosyal-medya/video-4.mp4", baslik: "freshly baked!" },
      { dosya: "/medya/sosyal-medya/video-5.mp4", baslik: "our current fave 'kanjers" },
      { dosya: "/medya/sosyal-medya/video-6.mp4", baslik: "lady finger!" },
      { dosya: "/medya/sosyal-medya/video-7.mp4", baslik: "Pazar'da bir gün!" },
      { dosya: "/medya/sosyal-medya/video-8.mp4", baslik: "today's mood bagel sandwich!" },
      { dosya: "/medya/sosyal-medya/video-9.mp4", baslik: "🍮 to be!" },
      { dosya: "/medya/sosyal-medya/video-10.mp4", baslik: "ekşi mayalı ramazan pidesi" },
    ],
  },

  flexAnimasyon: {
    gorselKlasor: "/medya/flex/",
    gorselSayisi: 7,
    kelimePairleri: [
      { sol: "daily",   sag: "fresh"   },
      { sol: "baked",   sag: "goods"   },
      { sol: "sweet",   sag: "special" },
      { sol: "local",   sag: "made"    },
      { sol: "crisp",   sag: "warm"    },
      { sol: "golden",  sag: "soft"    },
      { sol: "artisan", sag: "craft"   },
    ],
  },

  musteriYorumlari: {
    googleOrtalaması: 4.8,
    yorumSayisi: 127,
    googleYorumUrl: "https://maps.app.goo.gl/611cVGkepBt6999b6",
    yorumlar: [
      { isim: "Elif K.",  puan: 5, metin: "Ankara'nın en iyi fırını kesinlikle. Croissant'ları gerçekten Fransa'dan gelmiş gibi. Her sabah buradan başlamak bir ayrıcalık.", tarih: "1 hafta önce",  avatar: "E" },
      { isim: "Murat D.", puan: 5, metin: "Ekşi mayalı ekmekleri mükemmel. Hamur işlerinin kalitesi inanılmaz, her şey gerçekten el yapımı hissettiriyor.",               tarih: "2 hafta önce", avatar: "M" },
      { isim: "Zeynep A.",puan: 5, metin: "Bagel sandviçleri hayatımı değiştirdi. Hem mekân çok şirin hem de personel çok ilgili. Kesinlikle tekrar geleceğim!",            tarih: "3 hafta önce", avatar: "Z" },
      { isim: "Ahmet S.", puan: 5, metin: "Pazar günü sabah gitmek ritüel haline geldi. Çikolatalı pastası inanılmaz, üstelik fiyatlar da gayet makul.",                   tarih: "1 ay önce",    avatar: "A" },
      { isim: "Selin T.", puan: 5, metin: "Cookie'leri yemeden geçmek imkânsız. Taze pişmiş koku kapıdan gelince dayanamıyorum. Çankaya'nın saklı hazinesi.",               tarih: "1 ay önce",    avatar: "S" },
      { isim: "Burak Y.", puan: 4, metin: "Ürünler gerçekten çok kaliteli. Kahve ve pastanın kombinasyonu harika. Hafta sonu biraz kalabalık oluyor ama değer.",             tarih: "2 ay önce",    avatar: "B" },
      { isim: "Naz Ö.",   puan: 5, metin: "Ekşi mayalı ramazan pidesi muhteşemdi! Lady finger pastası da. Her ziyarette yeni bir şey keşfediyorum.",                        tarih: "2 ay önce",    avatar: "N" },
      { isim: "Can M.",   puan: 5, metin: "Piyade sokağının en güzel noktası. Croissant'larının kıtırlığı, ekmeğin içinin yumuşaklığı — gerçek ustalar var burada.",        tarih: "3 ay önce",    avatar: "C" },
    ],
  },

  hakkimizda: {
    bolumler: [
      {
        tip: "resim-sol" as const,
        gorsel: "/medya/hakkimizda/ilk-resim.webp",
        baslik: "Bir _sabah_ tutkusuyla başladı.",
        paragraf: [
          { metin: "Pazar Bakery, ", stil: "normal" },
          { metin: "2022'de küçük bir düş", stil: "italic-brown" },
          { metin: " ile doğdu. Ankara'nın en güzel mahallelerinden Çankaya'da,", stil: "normal" },
          { metin: " piyade sokağının sessiz köşesinde,", stil: "italic-green" },
          { metin: " bir fırın açma hayali kuruldu.", stil: "normal" },
          { metin: " Hayalin özü basitti: ", stil: "normal" },
          { metin: "gerçekten iyi ekmek", stil: "bold" },
          { metin: ", gerçekten iyi hamur işleri. Ne fazla ne eksik.", stil: "normal" },
        ],
      },
      {
        tip: "tam-gorsel" as const,
        gorsel: "/medya/hakkimizda/orta-resim.webp",
        baslik: undefined,
        paragraf: undefined,
      },
      {
        tip: "resim-sag" as const,
        gorsel: "/medya/hakkimizda/son-resim.webp",
        baslik: "Her gün, _taze_ başlamak.",
        paragraf: [
          { metin: "Sabahın erken saatlerinde,", stil: "normal" },
          { metin: " henüz sokak uyanmamışken,", stil: "italic-brown" },
          { metin: " biz zaten mutfaktayız. ", stil: "normal" },
          { metin: "Ekşi maya", stil: "bold" },
          { metin: " sabırla büyütülüyor, hamurlar ", stil: "normal" },
          { metin: "elle yoğruluyor", stil: "italic-green" },
          { metin: ", her şey ", stil: "normal" },
          { metin: "o gün için yapılıyor.", stil: "italic-brown" },
          { metin: " Dünden kalan bir şey yok — ", stil: "normal" },
          { metin: "çünkü taze olanı biliyoruz.", stil: "bold" },
          { metin: " Pazar Bakery; sadece bir fırın değil,", stil: "normal" },
          { metin: " mahallenizin sabah ritüeli.", stil: "italic-green" },
        ],
      },
    ],
  },

  araYazi: {
    on: "her sabah,",
    vurgu: "sıfırdan.",
    alt: "Dünden kalan bir hamur, bir ekmek, bir tat yok burada — çünkü tazeyken ne kadar güzel olduğunu biliyoruz.",
  },

  oneCikanKategoriler: {
    baslik: "Vitrinimizden",
    baslikVurgu: "seçtiklerimiz.",
    kategoriler: [
      {
        slug: "ekmekler",
        isim: "Ekmekler",
        aciklama: "Ekşi maya ile başlar,\nsabah ile biter.",
        gorseller: [
          "/medya/one-cikanlar/ekmek-1.webp",
          "/medya/one-cikanlar/ekmek-2.webp",
          "/medya/one-cikanlar/ekmek-3.webp",
          "/medya/one-cikanlar/ekmek-4.webp",
        ],
      },
      {
        slug: "sandvicler",
        isim: "Sandviçler",
        aciklama: "Odun fırınında pişmiş\nekmeğin içinde ne varsa.",
        gorseller: [
          "/medya/one-cikanlar/sandvic-1.webp",
          "/medya/one-cikanlar/sandvic-2.webp",
          "/medya/one-cikanlar/sandvic-3.webp",
        ],
      },
      {
        slug: "bagel-pretzel",
        isim: "Bagel",
        aciklama: "New York'tan ilham,\nPiyade'nin hamuru.",
        gorseller: [
          "/medya/one-cikanlar/bagel-1.webp",
          "/medya/one-cikanlar/bagel-2.webp",
          "/medya/one-cikanlar/bagel-3.webp",
          "/medya/one-cikanlar/bagel-4.webp",
        ],
      },
      {
        slug: "galette-kis",
        isim: "Galette & Kiş",
        aciklama: "Mevsimin sebzeleri,\nçıtır hamur içinde.",
        gorseller: [
          "/medya/one-cikanlar/galette-1.webp",
          "/medya/one-cikanlar/galette-2.webp",
          "/medya/one-cikanlar/galette-3.webp",
          "/medya/one-cikanlar/galette-4.webp",
        ],
      },
      {
        slug: "tatlilar",
        isim: "Tatlılar",
        aciklama: "Her gün yeni bir şey\ntezgahta sizi bekliyor.",
        gorseller: [
          "/medya/one-cikanlar/tatli-1.webp",
          "/medya/one-cikanlar/tatli-2.webp",
          "/medya/one-cikanlar/tatli-3.webp",
          "/medya/one-cikanlar/tatli-4.webp",
          "/medya/one-cikanlar/tatli-5.webp",
          "/medya/one-cikanlar/tatli-6.webp",
        ],
      },
    ],
  },

  navLinks: [
    { isim: "Anasayfa",   href: "/" },
    { isim: "Menümüz",    href: "/menu" },
    { isim: "Hakkımızda", href: "/hakkimizda" },
    { isim: "İletişim",   href: "/iletisim" },
  ],

  footer: {
    aciklama: "Çankaya'nın kalbinde, piyade sokağında. Her sabah taze.",
    linkler: [
      { isim: "Menümüz",    href: "/menu" },
      { isim: "Hakkımızda", href: "/hakkimizda" },
      { isim: "İletişim",   href: "/iletisim" },
    ],
  },
} as const;

export default CONFIG;
export type SlaytConfig  = typeof CONFIG.hero.slaytlar[number];
export type YorumConfig  = typeof CONFIG.musteriYorumlari.yorumlar[number];
