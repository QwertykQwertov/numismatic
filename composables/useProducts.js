// Реалистичные изображения монет и купюр (локальные SVG)
export const productsData = [
  {
    id: 1,
    name: '1 рубль 1801 года Александр I',
    year: '1801',
    type: 'coin',
    period: 'imperial',
    price: 125000,
    condition: 'good',
    isRare: true,
    seller: 'Александр Петров',
    image: '/images/coin-1.svg',
    description: 'Серебряный рубль времён Александра I. Монета в хорошем состоянии с чёткими деталями. Небольшая патина соответствует возрасту. Редкий экземпляр для серьёзной коллекции.'
  },
  {
    id: 2,
    name: '10 рублей 1909 года Николай II',
    year: '1909',
    type: 'coin',
    period: 'imperial',
    price: 89000,
    condition: 'excellent',
    isRare: true,
    seller: 'Елена Смирнова',
    image: '/images/coin-2.svg',
    description: 'Золотой червонец времён Николая II. Отличная сохранность, яркий штемпельный блеск. Редкая монета для царской серии.'
  },
  {
    id: 3,
    name: '50 рублей 1899 года',
    year: '1899',
    type: 'banknote',
    period: 'imperial',
    price: 45000,
    condition: 'fair',
    isRare: false,
    seller: 'Дмитрий Волков',
    image: '/images/banknote-1.svg',
    description: 'Банкнота 50 рублей образца 1899 года. Есть небольшие следы обращения, но все защитные элементы сохранены.'
  },
  {
    id: 4,
    name: 'Полтина 1924 года',
    year: '1924',
    type: 'coin',
    period: 'soviet',
    price: 32000,
    condition: 'good',
    isRare: false,
    seller: 'Мария Козлова',
    image: '/images/coin-3.svg',
    description: 'Серебряная полтина 1924 года. Классическая советская монета с гербом СССР. Хорошая сохранность для своего возраста.'
  },
  {
    id: 5,
    name: 'Червонец 1923 года',
    year: '1923',
    type: 'coin',
    period: 'soviet',
    price: 78000,
    condition: 'excellent',
    isRare: true,
    seller: 'Сергей Иванов',
    image: '/images/coin-4.svg',
    description: 'Золотой червонец 1923 года с изображением сеятеля. Одна из самых красивых советских монет. Отличная сохранность.'
  },
  {
    id: 6,
    name: '3 рубля 1992 года',
    year: '1992',
    type: 'coin',
    period: 'modern',
    price: 5500,
    condition: 'excellent',
    isRare: false,
    seller: 'Анна Новикова',
    image: '/images/coin-5.svg',
    description: 'Серебряные 3 рубля 1992 года выпуска. Монета в отличном состоянии, без царапин и потёртостей.'
  },
  {
    id: 7,
    name: '1000 рублей 1995 года',
    year: '1995',
    type: 'banknote',
    period: 'modern',
    price: 2500,
    condition: 'good',
    isRare: false,
    seller: 'Павел Морозов',
    image: '/images/banknote-2.svg',
    description: 'Банкнота 1000 рублей 1995 года. Хорошая сохранность для бумажной купюры. Коллекционный экземпляр.'
  },
  {
    id: 8,
    name: '5 копеек 1764 года Екатерина II',
    year: '1764',
    type: 'coin',
    period: 'imperial',
    price: 156000,
    condition: 'fair',
    isRare: true,
    seller: 'Виктор Орлов',
    image: '/images/coin-6.svg',
    description: 'Медная 5-копеечная монета времён Екатерины II. Синодальный период. Редкий экземпляр с чётким изображением.'
  },
  {
    id: 9,
    name: '1 копейка 1914 года',
    year: '1914',
    type: 'coin',
    period: 'imperial',
    price: 8500,
    condition: 'good',
    isRare: false,
    seller: 'Александр Петров',
    image: '/images/coin-7.svg',
    description: 'Медная копейка 1914 года. Последняя копейка Российской империи перед революцией. Хорошая сохранность.'
  },
  {
    id: 10,
    name: '10000 рублей 1992 года',
    year: '1992',
    type: 'banknote',
    period: 'modern',
    price: 3500,
    condition: 'excellent',
    isRare: false,
    seller: 'Елена Смирнова',
    image: '/images/banknote-3.svg',
    description: 'Легендарная "лимонница". Купюра периода высокой инфляции. Отличная сохранность, без сгибов.'
  },
  {
    id: 11,
    name: '2 копейки 1930 года',
    year: '1930',
    type: 'coin',
    period: 'soviet',
    price: 4200,
    condition: 'good',
    isRare: false,
    seller: 'Дмитрий Волков',
    image: '/images/coin-8.svg',
    description: 'Медные 2 копейки 1930 года. Тип с гуртом. Хорошая сохранность для медной монеты.'
  },
  {
    id: 12,
    name: '50000 рублей 1993 года',
    year: '1993',
    type: 'banknote',
    period: 'modern',
    price: 1800,
    condition: 'fair',
    isRare: false,
    seller: 'Мария Козлова',
    image: '/images/banknote-4.svg',
    description: 'Банкнота 50000 рублей 1993 года с изображением Кремля. Следы обращения, но все защитные элементы на месте.'
  }
];

export const getProductById = (id) => {
  return productsData.find(p => p.id === parseInt(id));
};

export const useProducts = () => {
  const getProducts = () => productsData;

  return {
    getProducts,
    getProductById
  };
};

export const getFeaturedProducts = () => productsData.slice(0, 4);
