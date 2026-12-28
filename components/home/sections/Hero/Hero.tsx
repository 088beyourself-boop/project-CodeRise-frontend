import { Container } from '@/components/common/Container/Container';
import styles from './Hero.module.css';

import Image from 'next/image';

const Hero = () => {
  return (
    <section className={styles.section} aria-labelledby="hero-title">
      <Container className={styles.heroWrapper}>
        <div className={styles.heroTextWrapper}>
          <h1 className={styles.mainTitle} id="hero-title">
            Маленькі кроки — великі зміни
          </h1>
          <p className={styles.text}>
            &quot;Щоденці&quot; — це блог про корисні звички, баланс і
            продуктивність. Ми ділимося простими ідеями та практиками, які
            допоможуть тобі бути ефективнішим щодня без зайвого стресу
          </p>
          <a className={styles.link} href="#join">
            Доєднатися
          </a>
        </div>
        <div className={styles.heroImgWrapper}>
          <Image
            className={styles.image}
            src="/images/hero.webp"
            alt="Людина веде щоденник за деревʼяним столом поруч із чашкою чаю"
            preload
            fill
            sizes="(min-width: 1376px) 640px, (min-width: 768px) calc((100vw - 96px) / 2), calc(100vw - 40px)"
          />
        </div>
      </Container>
    </section>
  );
};

export default Hero;
