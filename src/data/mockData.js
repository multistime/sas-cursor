export const formatArtworkSize = (width, height, unit = 'cm') => {
  if (unit === 'in') {
    const w = (width / 2.54).toFixed(1);
    const h = (height / 2.54).toFixed(1);
    return `${h} × ${w} in`;
  }
  return `${height} × ${width} cm`;
};

export const initialProfile = {
  id: 1,
  full_name: {
    ru: 'Любовь Сас',
    en: 'Liubou Sas'
  },
  bio: {
    ru: 'Любовь Сас (р. 1988) — художница из Беларуси, чьи картины выставляются на национальном и международном уровнях.\n\nПейзажи, абстракции и портреты автора созданы в особом стиле, объединяющем экспрессионизм и импрессионизм. Больше всего в творческом процессе художницу интересует «человек как образ» и перенос его духа на холст.',
    en: 'Liubou Sas (b. 1988) is an artist from Belarus whose paintings are exhibited nationally and internationally.\n\nThe author\'s landscapes, abstractions, and portraits are created in a special style that combines expressionism and impressionism. Most of all in the creative process, the artist is interested in "man as an image" and the transfer of his spirit to the canvas.'
  },
  quote: {
    ru: "В своих работах я стараюсь писать не человеческое лицо или тело, а душу.",
    en: "In my works, I try to paint not the human face or body, but the soul."
  },
  profile_image: "https://media-manager-c.questera.ai/greta-media/e8a20d61ce5e189741dbdf5021c40acf760cf02ae8e82f38a7384b3be3cc1df7bdb72f29620a64473bb3a57498ddfc26/images/aW1hZ2Uvd2VicA==/36c66fdac805659431bb5823fb19dad4.webp",
  preferred_unit: "cm",
  socials: {
    instagram: "https://www.instagram.com/sas._art_/",
    singulart: "https://www.singulart.com/en/artist/liubou-sas-21283"
  },
  settings: {
    show_exhibitions: true,
    homeArtworkCount: 6,
    defaultLanguage: 'ru',
    supportedLanguages: ['ru', 'en']
  }
};

export const initialExhibitions = [
  {
    id: 1,
    event_type: "solo",
    year: 2025,
    title: { ru: "Nature Inside / DK gallery", en: "Nature Inside / DK gallery" },
    location: { ru: "Минск, Беларусь", en: "Minsk, Belarus" }
  },
  {
    id: 2,
    event_type: "award",
    year: 2022,
    title: { ru: "Artbox project Palma, Полуфиналист", en: "Artbox project Palma, Semifinalist" },
    location: { ru: "Пальма-де-Майорка, Испания", en: "Palma de Mallorca, Spain" }
  },
  {
    id: 3,
    event_type: "group",
    year: 2021,
    title: { ru: "Осенний салон с Белгазпромбанком", en: "Autumn Salon with Belgazprombank" },
    location: { ru: "Дворец Искусства, Минск", en: "Palace of Art, Minsk" }
  },
  {
    id: 4,
    event_type: "group",
    year: 2021,
    title: { ru: "Art-Minsk 2021", en: "Art-Minsk 2021" },
    location: { ru: "Дворец Искусства, Минск", en: "Palace of Art, Minsk" }
  },
  {
    id: 5,
    event_type: "solo",
    year: 2020,
    title: { ru: "Тихий разговор", en: "Quiet Conversation" },
    location: { ru: "Галерея Университет культуры, Минск", en: "University of Culture Gallery, Minsk" }
  },
  {
    id: 6,
    event_type: "group",
    year: 2019,
    title: { ru: "Я Моне Я Шишкин Я Малевич", en: "I am Monet, I am Shishkin, I am Malevich" },
    location: { ru: "НЦСИ, Минск", en: "NCSI, Minsk" }
  },
  {
    id: 7,
    event_type: "award",
    year: 2018,
    title: { ru: "Конкурс молодых художников, 1 место", en: "Young Artists Competition, 1st place" },
    location: { ru: "Минск, Беларусь", en: "Minsk, Belarus" }
  },
  {
    id: 8,
    event_type: "publication",
    year: 2017,
    title: { ru: "Интервью для журнала Культура", en: "Interview for Kultura Magazine" },
    location: { ru: "Минск", en: "Minsk" }
  }
];

export const initialArtworks = [
  {
    id: 1,
    title: { ru: 'На краю', en: 'On the Edge' },
    medium: { ru: 'Масло, холст', en: 'Oil on Canvas' },
    images: ['https://media-manager-c.questera.ai/greta-media/e8a20d61ce5e189741dbdf5021c40acf760cf02ae8e82f38a7384b3be3cc1df7bdb72f29620a64473bb3a57498ddfc26/images/aW1hZ2UvanBlZw==/1a99e0741092a1e941676fc7a1ede15b.jpg'],
    width_cm: 80,
    height_cm: 100,
    price: 1200,
    is_sold: false,
    visible: true,
    featured: true
  },
  {
    id: 2,
    title: { ru: 'Погружение', en: 'Immersion' },
    medium: { ru: 'Акрил, холст', en: 'Acrylic on Canvas' },
    images: ['https://media-manager-c.questera.ai/greta-media/e8a20d61ce5e189741dbdf5021c40acf760cf02ae8e82f38a7384b3be3cc1df7bdb72f29620a64473bb3a57498ddfc26/images/aW1hZ2UvanBlZw==/eb2e4d9efceb393a9c4d7afa3b8453c2.jpg'],
    width_cm: 90,
    height_cm: 120,
    price: 1500,
    is_sold: true,
    visible: true,
    featured: true
  },
  {
    id: 3,
    title: { ru: 'Тишина', en: 'Silence' },
    medium: { ru: 'Масло, холст', en: 'Oil on Canvas' },
    images: ['https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&q=80&w=1000'],
    width_cm: 100,
    height_cm: 100,
    price: 1800,
    is_sold: false,
    visible: true,
    featured: true
  },
  {
    id: 4,
    title: { ru: 'Всплеск', en: 'Splash' },
    medium: { ru: 'Акрил, холст', en: 'Acrylic on Canvas' },
    images: ['https://images.unsplash.com/photo-1508344928928-7137b29de216?auto=format&fit=crop&q=80&w=1000'],
    width_cm: 60,
    height_cm: 80,
    price: 900,
    is_sold: false,
    visible: true,
    featured: false
  },
  {
    id: 5,
    title: { ru: 'Рассвет', en: 'Dawn' },
    medium: { ru: 'Масло, холст', en: 'Oil on Canvas' },
    images: ['https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=1000'],
    width_cm: 120,
    height_cm: 90,
    price: 2100,
    is_sold: true,
    visible: true,
    featured: true
  },
  {
    id: 6,
    title: { ru: 'Отражение', en: 'Reflection' },
    medium: { ru: 'Смешанная техника', en: 'Mixed Media' },
    images: ['https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&q=80&w=1000'],
    width_cm: 50,
    height_cm: 70,
    price: 850,
    is_sold: false,
    visible: true,
    featured: false
  }
];