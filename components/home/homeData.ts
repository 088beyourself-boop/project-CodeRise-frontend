import type { Author } from '@/types';

export const articles = [
  {
    id: 'morning-habit',
    image: '/images/popular1_2x.jpg',
    category: 'Продуктивність',
    title: 'Як сформувати звичку ранкового підйому',
    author: 'Анастасія Олійник',
    date: '27.03.2025',
    readTime: '5 хв',
  },
  {
    id: 'drink-water',
    image: '/images/popular2_2x.jpg',
    category: 'Здоров’я',
    title: 'Пиття води протягом дня',
    author: 'Назар Ткаченко',
    date: '30.03.2025',
    readTime: '5 хв',
  },
  {
    id: 'gratitude-journal',
    image: '/images/popular3_2x.jpg',
    category: 'Особистісний розвиток',
    title: 'Ведення щоденника подяки',
    author: 'Єва Бондаренко',
    date: '02.04.2025',
    readTime: '5 хв',
  },
  {
    id: 'digital-detox',
    image: '/images/popular4_2x.jpg',
    category: 'Відпочинок і сон',
    title: 'Цифровий детокс перед сном',
    author: 'Єва Бондаренко',
    date: '15.04.2025',
    readTime: '5 хв',
  },
] as const;

export const authors: Author[] = [
  {
    _id: 'anastasiia',
    name: 'Анастасія Олійник',
    avatarUrl: '/images/team1_2x.jpg',
    articlesAmount: 0,
  },
  {
    _id: 'nazar',
    name: 'Назар Ткаченко',
    avatarUrl: '/images/team2_2x.jpg',
    articlesAmount: 0,
  },
  {
    _id: 'yeva',
    name: 'Єва Бондаренко',
    avatarUrl: '/images/team3_2x.jpg',
    articlesAmount: 0,
  },
  {
    _id: 'dmytro',
    name: 'Дмитро Романенко',
    avatarUrl: '/images/team4_2x.jpg',
    articlesAmount: 0,
  },
];
