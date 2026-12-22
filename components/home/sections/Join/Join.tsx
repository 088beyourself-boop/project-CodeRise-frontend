import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/common/Container/Container';
import styles from './Join.module.css';

type JoinProps = {
  isAuthenticated: boolean;
};

export function Join({ isAuthenticated }: JoinProps) {
  return (
    <section className={styles.section} id="join" aria-labelledby="join-title">
      <Container>
        <div className={styles.banner}>
          <Image
            className={styles.image}
            src="/images/join_2x.jpg"
            alt="Люди займаються спортом у парку"
            fill
            sizes="(min-width: 1440px) 1312px, (min-width: 768px) calc(100vw - 64px), calc(100vw - 40px)"
          />
          <div className={styles.overlay} />
          <div className={styles.content}>
            <h2 className={styles.title} id="join-title">
              Ставай частиною спільноти корисних звичок
            </h2>
            <p className={styles.description}>
              Приєднуйся до “Щоденців” — людей, які щодня роблять маленькі кроки
              до здоров’я, продуктивності та балансу. Ділися своїм досвідом і
              надихай інших на зміни.
            </p>
            <Link
              className={styles.button}
              href={isAuthenticated ? '/profile' : '/auth/register'}
            >
              Розпочати сьогодні
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
