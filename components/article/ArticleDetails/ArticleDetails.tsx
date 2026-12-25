import styles from './ArticleDetails.module.css';
import { SaveArticleButton } from './SaveArticleButton';
import Image from 'next/image';

export interface ArticleItem {
  id: string;
  title: string;
  author: string;
  publishedAt: string;
  image: string;
  paragraphs: string[];
  category?: string;
  stats?: string;
}

const MOCK_ARTICLE: ArticleItem = {
  id: '1',
  title: 'Як сформувати звичку ранкового підйому',
  author: 'Анастасія Олійник',
  publishedAt: '22.07.2025',
  image: 'https://placehold.co/640x400/png?text=Morning+Routine',
  paragraphs: [
    'Ранковий підйом стає легшим тоді, коли вечірня підготовка не потребує зайвих рішень зранку.',
    'Починати варто з невеликого зсуву часу та стабільного режиму сну, щоб організм адаптувався без стресу.',
    'Навіть 15–20 спокійних хвилин для себе до початку активного дня допомагають краще тримати фокус.',
  ],
};

const MOCK_POPULAR: ArticleItem[] = [
  {
    id: '2',
    title: 'Як сформувати звичку ранкового підйому',
    author: 'Анастасія Олійник',
    publishedAt: '22.07.2025',
    image: 'https://placehold.co/400x260/png?text=Story+1',
    paragraphs: [],
    category: 'Здоров’я',
    stats: '120',
  },
  {
    id: '3',
    title: 'Пити воду протягом дня',
    author: 'Дмитро Романенко',
    publishedAt: '20.07.2025',
    image: 'https://placehold.co/400x260/png?text=Story+2',
    paragraphs: [],
    category: 'Звички',
    stats: '98',
  },
  {
    id: '4',
    title: 'Ведення щоденника подяки',
    author: 'Дарина Ковальчук',
    publishedAt: '18.07.2025',
    image: 'https://placehold.co/400x260/png?text=Story+3',
    paragraphs: [],
    category: 'Саморозвиток',
    stats: '85',
  },
];

interface ArticleDetailsProps {
  article?: ArticleItem;
  recommended?: ArticleItem[];
}

export function ArticleDetails({
  article = MOCK_ARTICLE,
  recommended = MOCK_POPULAR,
}: ArticleDetailsProps) {
  return (
    <section className={styles.wrapper} aria-labelledby="article-heading">
      <article className={styles.article}>
        <div className={styles.hero}>
          <div className={styles.meta}>
            <h1 id="article-heading" className={styles.title}>
              {article.title}
            </h1>
            <p className={styles.metaText}>Автор: {article.author}</p>
            <p className={styles.metaText}>
              Опубліковано: {article.publishedAt}
            </p>
          </div>

          <Image
            src={article.image}
            alt={article.title}
            width={640}
            height={400}
            className={styles.cover}
          />
        </div>

        <div className={styles.bodyGrid}>
          <div className={styles.content}>
            {article.paragraphs.map((text, index) => (
              <p key={index} className={styles.paragraph}>
                {text}
              </p>
            ))}
          </div>

          <aside className={styles.saveCard} aria-label="Збереження статті">
            <h2 className={styles.saveTitle}>Збережіть собі статтю</h2>
            <p className={styles.saveText}>
              Щоб не загубити корисний матеріал, збережіть його до власної
              добірки.
            </p>
            <SaveArticleButton articleId={article.id} />
          </aside>
        </div>
      </article>

      <section
        className={styles.recommendedSection}
        aria-labelledby="popular-stories-heading"
      >
        <h2 id="popular-stories-heading" className={styles.sectionTitle}>
          Популярні історії
        </h2>
        <div className={styles.cardsGrid}>
          {recommended.map((story) => (
            <article key={story.id} className={styles.card}>
              <Image
                src={story.image}
                alt={story.title}
                width={400}
                height={260}
                className={styles.cardImage}
              />
              {story.category && (
                <span className={styles.cardCategory}>{story.category}</span>
              )}
              <h3 className={styles.cardTitle}>
                <a href={`/articles/${story.id}`} className={styles.cardLink}>
                  {story.title}
                </a>
              </h3>
              <div className={styles.cardFooter}>
                <p className={styles.cardMetaLine}>
                  <time>{story.publishedAt}</time>
                  {story.stats !== undefined && (
                    <>
                      <span className={styles.separator} aria-hidden="true">
                        •
                      </span>
                      <span className={styles.rate}>
                        {story.stats}
                        <Image
                          src="/icons/bookmark.svg"
                          alt=""
                          width={16}
                          height={16}
                        />
                      </span>
                    </>
                  )}
                </p>
                <button
                  type="button"
                  className={styles.cardBookmarkBtn}
                  aria-label="Зберегти статтю"
                >
                  <Image
                    src="/icons/bookmark.svg"
                    alt=""
                    width={24}
                    height={24}
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}
