// lib/menu-data.ts — Pazar Bakery menü verisi

export type Urun = {
  isim: string;
  aciklama?: string;
  fiyat: number;
  gorsel?: string;
  ozel?: boolean;
};

export type AltGrup = {
  baslik: string;
  gorsel?: string;
  urunler: Urun[];
};

export type MenuKategori = {
  slug: string;
  isim: string;
  ingIsim: string;       // arka plan dekoratif yazı
  bgRenk: string;
  yazAcik: boolean;      // true = beyaz metin (koyu bg)
  tip: "kart" | "zigzag" | "split" | "liste" | "karma";
  urunler?: Urun[];
  altGruplar?: AltGrup[];
};

// Görsel notları:
// Instagram öncelikli, Yemeksepeti (YS) yedek
// /medya/one-cikanlar/ → Instagram fotoğrafları
// /medya/menu/         → Yemeksepeti fotoğrafları

export const MENU: MenuKategori[] = [
  /* ─── 1. EKMEKLER ───────────────────────────────────── */
  {
    slug: "ekmekler",
    isim: "Ekmekler",
    ingIsim: "BREADS",
    bgRenk: "#FAF7F2",
    yazAcik: false,
    tip: "kart",
    urunler: [
      // IG: 51_ekşi-maya
      { isim: "Ekşi Maya Ekmek",  aciklama: "Uzun fermantasyon, derin lezzet — her gün sabah sıfırdan.",  fiyat: 280, gorsel: "/medya/menu/ig-eksi-maya.webp",       ozel: true },
      // IG: 29_tam-buğday
      { isim: "Tam Buğday Ekmek", aciklama: "Kepekli buğday, tok doku, fırından yeni çıkmış.",             fiyat: 260, gorsel: "/medya/menu/ig-tam-bugday.webp"       },
      // IG: 58_baguette
      { isim: "Baguette",         aciklama: "Çıtır kabuk, hava dolu iç — klasik Fransız yöntemi.",         fiyat: 180, gorsel: "/medya/menu/ig-baguette.webp"         },
      // IG: 49_brioche
      { isim: "Brioche",          aciklama: "Tereyağlı, hafif tatlı, zengin dokulu.",                       fiyat: 200, gorsel: "/medya/menu/ig-brioche.webp"          },
      // IG: 63_everything-bagel
      { isim: "Everything Bagel", aciklama: "Haşlanmış, fırınlanmış — susam, haşhaş, sarımsak.",           fiyat: 150, gorsel: "/medya/menu/ig-everything-bagel.webp" },
      // YS: sade-bagel.jpg (4331696 — "Sade Bagel" etiketli)
      { isim: "Sade Bagel",       aciklama: "New York stili, çıtır dış, çiğnenebilir iç.",                 fiyat: 130, gorsel: "/medya/menu/sade-bagel.webp" },
      // YS: sade-pretzel.jpg (4331697 — "Sade Pretzel" etiketli)
      { isim: "Sade Pretzel",     aciklama: "Çıtır kabuk, tuzlu son dokunuş.",                             fiyat: 130, gorsel: "/medya/menu/sade-pretzel.webp" },
    ],
  },

  /* ─── 2. SANDVİÇLER ─────────────────────────────────── */
  {
    slug: "sandvicler",
    isim: "Sandviçler",
    ingIsim: "SANDWICHES",
    bgRenk: "#3D2B1F",
    yazAcik: true,
    tip: "zigzag",
    urunler: [
      // YS: 4331690 — "Pazar Steak Sandviç" etiketli
      { isim: "Pazar Steak Sandviç",    aciklama: "Dana bonfile, karamelize soğan, roka, özel aioli — ekşi maya arasında.",  fiyat: 480, gorsel: "/medya/menu/sandvic-steak.webp",       ozel: true },
      // YS: 4331691 — "Brioche Tavuk Sandviç" etiketli
      { isim: "Brioche Tavuk Sandviç",  aciklama: "Izgara tavuk, avokado, marul, ev yapımı aioli, brioche ekmek.",            fiyat: 420, gorsel: "/medya/menu/sandvic-brioche-tavuk.webp" },
      // YS: 4331692 — "Balzamik Sosis Sandviç" etiketli
      { isim: "Balzamik Sosis Sandviç", aciklama: "El yapımı sosis, balzamik soğan, dijon hardal, çıtır ekmek.",              fiyat: 380, gorsel: "/medya/menu/sandvic-sosis.webp"          },
      // IG: 23_focaccio-sandviç
      { isim: "Focaccia Sandviç",       aciklama: "Ev yapımı focaccia, pesto, mozzarella, kurutulmuş domates.",               fiyat: 360, gorsel: "/medya/menu/ig-focaccia-sandvic.webp" },
      // YS: 4331694 — "Füme Kaburga Tost" etiketli
      { isim: "Füme Kaburga Tost",      aciklama: "Yavaş pişmiş dana kaburga, mantar duxelles, cheddar, sourdough.",         fiyat: 400, gorsel: "/medya/menu/tost-fume-kaburga.webp"     },
      // YS: 4331695 — "Avokado Tost" etiketli
      { isim: "Avokado Tost",           aciklama: "Ekşi maya üstü avokado, limon, pul biber, taze mikroyeşil.",               fiyat: 340, gorsel: "/medya/menu/tost-avokado.webp"          },
    ],
  },

  /* ─── 3. BAGEL & PRETZEL ────────────────────────────── */
  {
    slug: "bagel-pretzel",
    isim: "Bagel & Pretzel",
    ingIsim: "BAGEL",
    bgRenk: "#F5EFE7",
    yazAcik: false,
    tip: "split",
    altGruplar: [
      {
        baslik: "Bagel",
        // bagel-4 = everything bagel tohumlanıyor (güzel process shot)
        gorsel: "/medya/one-cikanlar/bagel-4.webp",
        urunler: [
          // YS: 4331701 — "Bagel Salami" etiketli
          { isim: "Bagel Salami",        aciklama: "Salam, krem peynir, roka, domates.",         fiyat: 360, gorsel: "/medya/menu/bagel-salami.webp"  },
          // YS: 4331703 — "Bagel Hindi Füme" etiketli
          { isim: "Bagel Hindi Füme",    aciklama: "Füme hindi, avokado, krem peynir, limon.",    fiyat: 340, gorsel: "/medya/menu/bagel-hindi.webp"   },
          // YS: 4331704 — "Bagel Somon" etiketli
          { isim: "Bagel Somon",         aciklama: "Füme somon, krem peynir, kapari, dereotu.",    fiyat: 400, gorsel: "/medya/menu/bagel-somon.webp",   ozel: true },
          // YS: 4331705 — "Avokado Ezine Bagel" etiketli
          { isim: "Avokado Ezine Bagel", aciklama: "Avokado, ezine peyniri, pul biber, limon.",   fiyat: 380, gorsel: "/medya/menu/bagel-avokado.webp" },
        ],
      },
      {
        baslik: "Pretzel",
        // bagel-3 = haşlama process shot (bagel/pretzel yapım süreci)
        gorsel: "/medya/one-cikanlar/bagel-3.webp",
        urunler: [
          // YS: 4331698 — "Pretzel Caprese" etiketli
          { isim: "Pretzel Caprese", aciklama: "Taze mozzarella, domates, fesleğen, balzamik.",  fiyat: 320, gorsel: "/medya/menu/pretzel-caprese.webp" },
          // YS: 4331699 — "Pretzel Sosis" etiketli
          { isim: "Pretzel Sosis",   aciklama: "Izgara sosis, dijon hardal, karamelize soğan.",   fiyat: 300, gorsel: "/medya/menu/pretzel-sosis.webp"   },
          // YS: 4331702 — "Pretzel Füme" etiketli
          { isim: "Pretzel Füme",    aciklama: "Füme et, ev turşusu, özel sos.",                  fiyat: 320, gorsel: "/medya/menu/pretzel-fume.webp"    },
        ],
      },
    ],
  },

  /* ─── 4. GALETTE & KİŞ ──────────────────────────────── */
  {
    slug: "galette-kis",
    isim: "Galette & Kiş",
    ingIsim: "GALETTE",
    bgRenk: "#FAF7F2",
    yazAcik: false,
    tip: "kart",
    urunler: [
      // IG: 24_incir-galette
      { isim: "İncir Galette",          aciklama: "Taze incir, mavi peynir, ceviz, kekik balı, çıtır hamur.",   fiyat: 320, gorsel: "/medya/menu/ig-incir-galette.webp",       ozel: true },
      // IG: 01_mantarlı-galette
      { isim: "Mantarlı Galette",       aciklama: "Karışık mantar, kekik, ricotta, limon kabuğu.",              fiyat: 300, gorsel: "/medya/menu/ig-mantarli-galette.webp"    },
      // IG: 02_köz-patlıcanlı
      { isim: "Köz Patlıcanlı Galette", aciklama: "Köz patlıcan, feta peyniri, nar ekşisi, taze domates.",      fiyat: 280, gorsel: "/medya/menu/ig-koz-patlican-galette.webp" },
      // IG: 27_pırasalı-kiş
      { isim: "Pırasalı Kiş",           aciklama: "Pırasa, gruyère peyniri, krema dolgusu, sütlü kısa hamur.",  fiyat: 300, gorsel: "/medya/menu/ig-pirasali-kis.webp"        },
    ],
  },

  /* ─── 5. ÖĞÜN ───────────────────────────────────────── */
  {
    slug: "ogun",
    isim: "Öğün",
    ingIsim: "MAINS",
    bgRenk: "#FAF7F2",
    yazAcik: false,
    tip: "liste",
    altGruplar: [
      {
        baslik: "Pizza",
        urunler: [
          // YS: 4331709 — "Pizzetta Sebzeli" etiketli
          { isim: "Pizzetta Sebzeli",  aciklama: "Mevsim sebzeleri, domates sosu, mozzarella.",           fiyat: 320, gorsel: "/medya/menu/ys-pizza-sebzeli.webp" },
          // YS: 4331710 — "Caprese Pizzetta" etiketli
          { isim: "Caprese Pizzetta",  aciklama: "Taze mozzarella, domates, fesleğen, zeytinyağı.",       fiyat: 340, gorsel: "/medya/menu/ys-pizza-caprese.webp" },
          { isim: "Rustik Pizzette",   aciklama: "Kırmızı soğan, zeytin, kapari, sardalya, ricotta.",     fiyat: 360, ozel: true },
          { isim: "Mantar Pizzette",   aciklama: "Karışık mantar, ricotta, kekik, parmesan.",             fiyat: 340 },
        ],
      },
      {
        baslik: "Kaseler",
        urunler: [
          // YS: 4331679 — "Somon Kase" etiketli
          { isim: "Somon Kase",   aciklama: "Füme somon, avokado, quinoa, edamame, miso-limon sos.", fiyat: 480, gorsel: "/medya/menu/kase-somon.webp",   ozel: true },
          // YS: 4331682 — "Tavuk Kase" etiketli
          { isim: "Tavuk Kase",   aciklama: "Izgara tavuk, kavrulmuş tahıl, közlenmiş sebze, tahini.", fiyat: 420, gorsel: "/medya/menu/kase-tavuk.webp"   },
          // YS: 4331680 — "Vegan Kase" etiketli
          { isim: "Vegan Kase",   aciklama: "Nohut, quinoa, avokado, yeşillik, limon-tahini sos.",    fiyat: 380, gorsel: "/medya/menu/kase-vegan.webp"   },
          // YS: 4331683 — "Vegan Burger" etiketli
          { isim: "Vegan Burger", aciklama: "Mercimek köfte, avokado, turşu, vegan özel sos.",        fiyat: 360, gorsel: "/medya/menu/vegan-burger.webp" },
          // YS: 4331684 — "Pazar Köfte" etiketli
          { isim: "Pazar Köfte",  aciklama: "El yapımı ızgara köfte, pita, cacık, taze domates.",     fiyat: 400, gorsel: "/medya/menu/pazar-kofte.webp"  },
        ],
      },
      {
        baslik: "Yan Ürünler & Salata",
        urunler: [
          // YS: 4331712 — "Patatas Bravas" etiketli
          { isim: "Patatas Bravas",               aciklama: "Çıtır patates, acı salsa, sarımsaklı aioli.",         fiyat: 200, gorsel: "/medya/menu/ys-patatas-bravas.webp" },
          // YS: 4331713 — "Peynirli & Zeytinli Çubuk" etiketli
          { isim: "Peynirli & Zeytinli Çubuk",    aciklama: "El açması hamur, beyaz peynir dolgu, siyah zeytin.",  fiyat: 180, gorsel: "/medya/menu/ys-peynirli-cubuk.webp" },
          // YS: 4331714 — "Pazar Salata" etiketli
          { isim: "Pazar Salata",                 aciklama: "Mevsim yeşillikleri, nar tanesi, ceviz, balzamik.",   fiyat: 220, gorsel: "/medya/menu/ys-pazar-salata.webp"   },
          // YS: 40206944 — "Kabaklı & Elmalı Soğuk Çorba" etiketli
          { isim: "Kabaklı & Elmalı Soğuk Çorba", aciklama: "Mevsimlik, soğuk servis, taze naneli.",              fiyat: 240, gorsel: "/medya/menu/ys-kabakli-corba.webp"   },
        ],
      },
    ],
  },

  /* ─── 6. TATLILAR ──────────────────────────────────── */
  {
    slug: "tatlilar",
    isim: "Tatlılar",
    ingIsim: "SWEETS",
    bgRenk: "#FAF7F2",
    yazAcik: false,
    tip: "karma",
    altGruplar: [
      {
        baslik: "Vitrin Seçkileri",
        urunler: [
          // IG: 11_crème-brûlée
          { isim: "Crème Brûlée",  aciklama: "Vanilya kreması, karamelize şeker kabuğu, soğuk servis.", fiyat: 280, gorsel: "/medya/menu/ig-creme-brulee.webp",  ozel: true },
          // IG: 36_lady-finger
          { isim: "Lady Finger",   aciklama: "Ladyfinger bisküvi, mascarpone krema, hafif bitter kakao.", fiyat: 240, gorsel: "/medya/menu/ig-lady-finger.webp"   },
          // IG: 17_mille-feuille
          { isim: "Mille-Feuille", aciklama: "Çıtır milföy katmanları, vanilyalı diplomat krema.",       fiyat: 260, gorsel: "/medya/menu/ig-mille-feuille.webp" },
          // IG: 30_tiramisu
          { isim: "Tiramisu",      aciklama: "Espresso batırmalı bisküvi, mascarpone, taze kakao.",      fiyat: 260, gorsel: "/medya/menu/ig-tiramisu.webp"      },
          // IG: 41_krem-karamel
          { isim: "Krem Karamel",  aciklama: "Yumurta kreması, bitter karamel — günlük taze.",           fiyat: 240, gorsel: "/medya/menu/ig-krem-karamel.webp"  },
          // IG: 43_profiterol
          { isim: "Profiterol",    aciklama: "Choux hamuru, çikolata sos, vanilyalı crema.",             fiyat: 220, gorsel: "/medya/menu/ig-profiterol.webp"    },
        ],
      },
      {
        baslik: "Bun'lar & Kekler",
        urunler: [
          // IG: 03_cinnamon-buns
          { isim: "Cinnamon Buns",                          aciklama: "Tarçın-pekan dolgu, cream cheese glasaj.",        fiyat: 160, gorsel: "/medya/menu/ig-cinnamon-buns.webp" },
          // IG: 39_humus-bun
          { isim: "Humus Bun",                              aciklama: "Tuzlu-tatlı denge, susam, tatlı biber kreması.",  fiyat: 180, gorsel: "/medya/menu/ig-humus-bun.webp"    },
          // IG: 31_antep-fıstıklı
          { isim: "Antep Fıstıklı Frambuazlı Çikolatalı Bun", aciklama: "Üç katmanlı zenginlik.",                      fiyat: 200, gorsel: "/medya/menu/ig-antep-bun.webp"    },
          // YS: 4331728 — "Brownie" etiketli
          { isim: "Brownie",                                aciklama: "Bitter çikolata, ceviz, fudgy doku.",             fiyat: 160, gorsel: "/medya/menu/tatli-brownie.webp"       },
          // YS: 37511194 — "Hibiscus Kremalı Limonlu Haşhaşlı Kek" etiketli
          { isim: "Hibiscus Kremalı Limonlu Haşhaşlı Kek",    aciklama: "Haşhaş keki, limon-hibiscus krema.",              fiyat: 200, gorsel: "/medya/menu/tatli-hibiscus-kek.webp"  },
          // YS: 4331729 — "Çilekli Tart" etiketli
          { isim: "Çilekli Tart",                           aciklama: "Krema dolgu, taze çilek, çıtır kısa hamur.",      fiyat: 220, gorsel: "/medya/menu/tatli-cilek-tart.webp"    },
          // YS: 4331730 — "Limonlu Tart" etiketli
          { isim: "Limonlu Tart",                           aciklama: "Tatlı-ekşi lemon curd, merengli üst.",            fiyat: 220, gorsel: "/medya/menu/tatli-limonlu-tart.webp"  },
          // IG: 19_çikolatalı-mousse
          { isim: "Çikolatalı Mousse",                      aciklama: "Bitter çikolata, hafif dokulu, soğuk servis.",    fiyat: 240, gorsel: "/medya/menu/ig-cikolata-mousse.webp" },
        ],
      },
      {
        baslik: "Doughnut",
        urunler: [
          // YS: 4331720 — "Doughnut White Chocolate & Wild Berries" etiketli
          { isim: "White Chocolate & Wild Berries", fiyat: 140, gorsel: "/medya/menu/doughnut-white-choc.webp"    },
          // YS: 4331725 — "Doughnut Salted Caramel" etiketli
          { isim: "Salted Caramel",                 fiyat: 140, gorsel: "/medya/menu/doughnut-salted-caramel.webp" },
          // YS: 4331726 — "Doughnut Velvet Chocolate" etiketli
          { isim: "Velvet Chocolate",               fiyat: 140, gorsel: "/medya/menu/doughnut-velvet-choc.webp"    },
          // YS: 4331724 — "Doughnut Vanilla" etiketli
          { isim: "Vanilla",                        fiyat: 120, gorsel: "/medya/menu/doughnut-vanilla.webp"        },
          { isim: "Peanut Banana",                  fiyat: 140 },
          // YS: 4331715 — "Mini Doughnuts Box" etiketli
          { isim: "Mini Doughnuts Box — 20 adet",   fiyat: 600, gorsel: "/medya/menu/doughnut-mini-box.webp",       ozel: true },
        ],
      },
    ],
  },

  /* ─── 7. İÇECEKLER ─────────────────────────────────── */
  {
    slug: "icecekler",
    isim: "İçecekler",
    ingIsim: "DRINKS",
    bgRenk: "#2C1F17",
    yazAcik: true,
    tip: "liste",
    altGruplar: [
      {
        baslik: "Soğuk",
        urunler: [
          // YS: 4331742
          { isim: "Taze Sıkma Portakal Suyu",       fiyat: 140, gorsel: "/medya/menu/ys-portakal-suyu.webp"   },
          // YS: 4331738
          { isim: "Pazar Usulü Limonata",            fiyat: 120, gorsel: "/medya/menu/ys-limonata.webp"        },
          // YS: 4331740
          { isim: "Ev Yapımı Iced Tea",              fiyat: 110, gorsel: "/medya/menu/ys-iced-tea.webp"        },
          // YS: 4331743
          { isim: "Köpüklü Yeşil Elma Suyu",         fiyat: 120, gorsel: "/medya/menu/ys-yesil-elma.webp"      },
          // YS: görsel yok
          { isim: "Köpüklü Ahududu Suyu",            fiyat: 120 },
          // YS: 4331741
          { isim: "Vitamin-Shot",                    fiyat: 100, gorsel: "/medya/menu/ys-vitamin-shot.webp"    },
          // YS: 10550411
          { isim: "Lime & Nane Kombucha",            fiyat: 140, gorsel: "/medya/menu/ys-kombucha-lime.webp"   },
          // YS: 10550410
          { isim: "Köpüklü Orman Meyveli Kombucha",  fiyat: 140, gorsel: "/medya/menu/ys-kombucha-orman.webp"  },
          // YS: 4331746
          { isim: "Iced Americano",                  fiyat: 130, gorsel: "/medya/menu/ys-iced-americano.webp"  },
          // YS: 4331747
          { isim: "Iced Latte",                      fiyat: 150, gorsel: "/medya/menu/ys-iced-latte.webp"      },
          // YS: 4331748
          { isim: "Iced Cappuccino",                 fiyat: 150, gorsel: "/medya/menu/ys-iced-cappuccino.webp" },
          // YS: 4331731
          { isim: "Coca-Cola 25cl",                  fiyat: 80,  gorsel: "/medya/menu/ys-cola.webp"            },
          // YS: 4331734
          { isim: "Niğde Gazozu 25cl",               fiyat: 80,  gorsel: "/medya/menu/ys-nigde-gazozu.webp"    },
          // YS: 4331735
          { isim: "Soda 20cl",                       fiyat: 70,  gorsel: "/medya/menu/ys-soda.webp"            },
          // YS: 4331736
          { isim: "Su 33cl",                         fiyat: 60,  gorsel: "/medya/menu/ys-su.webp"              },
        ],
      },
      {
        baslik: "Sıcak",
        urunler: [
          // YS: 4331750
          { isim: "Espresso",        fiyat: 100, gorsel: "/medya/menu/ys-espresso.webp"       },
          // YS: 4331751
          { isim: "Double Espresso", fiyat: 130, gorsel: "/medya/menu/ys-double-espresso.webp" },
          // YS: 4331749
          { isim: "Americano",       fiyat: 130, gorsel: "/medya/menu/ys-americano.webp"      },
          // YS: 4331752
          { isim: "Latte",           fiyat: 160, gorsel: "/medya/menu/ys-latte.webp"          },
          // YS: 4331753
          { isim: "Cappuccino",      fiyat: 160, gorsel: "/medya/menu/ys-cappuccino.webp"     },
          // YS: 4331755
          { isim: "Cortado",         fiyat: 150, gorsel: "/medya/menu/ys-cortado.webp"        },
          // YS: 4331754
          { isim: "Flat White",      fiyat: 160, gorsel: "/medya/menu/ys-flat-white.webp"     },
          // YS: 4331756
          { isim: "Sıcak Çikolata",  fiyat: 180, gorsel: "/medya/menu/ys-sicak-cikolata.webp" },
        ],
      },
    ],
  },
];
