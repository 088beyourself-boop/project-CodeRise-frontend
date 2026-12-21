import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/common/Container/Container';
import { articles } from '../../homeData';
import styles from './Popular.module.css';

export function Popular() {
  return (
    <section className={styles.section} aria-labelledby="popular-title">
      <Container>
        <h2 className={styles.title} id="popular-title">
          Популярні статті
        </h2>
        <ul className={styles.list}>
          {articles.map((article) => (
            <li className={styles.card} key={article.id}>
              <Image
                className={styles.image}
                src={article.image}
                alt=""
                width={843}
                height={843}
                sizes="(min-width: 1440px) 33vw, (min-width: 768px) 50vw, 100vw"
              />
              <div className={styles.cardContent}>
                <p className={styles.category}>{article.category}</p>
                <h3 className={styles.cardTitle}>{article.title}</h3>
                <p className={styles.meta}>{article.author}</p>
                <p className={styles.metaLine}>
                  <time>{article.date}</time>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </p>
                <div className={styles.cardActions}>
                  <Link className={styles.cardLink} href="/articles">
                    Переглянути статтю
                  </Link>

                  <button
                    className={styles.bookmarkButton}
                    type="button"
                    aria-label="Зберегти статтю"
                    disabled
                  >
                    <Image
                      src="/icons/bookmark-logo.svg"
                      alt=""
                      width={24}
                      height={24}
                    />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className={styles.action}>
          <Link className={styles.button} href="/articles">
            Переглянути всі
          </Link>
        </div>
      </Container>
    </section>
  );
}
