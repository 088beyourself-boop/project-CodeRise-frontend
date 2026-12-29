import { Container } from '@/components/common/Container/Container';
import styles from './About.module.css';
import Image from 'next/image';

const About = () => {
  return (
    <section className={styles.section} aria-labelledby="about-title">
      <Container className={styles.container}>
        <h2 className={styles.mainTitle} id="about-title">
          Чому варто читати &quot;Щоденці&quot;?
        </h2>
        <div className={styles.wrapper}>
          <p className={styles.description}>
            У світі, де все крутиться надто швидко, важливо мати прості
            орієнтири. &quot;Щоденці&quot; допоможуть зосередитися на головному:
            звичках, що формують баланс, ефективність і внутрішню гармонію.
          </p>
          <ul className={styles.list}>
            <li className={styles.item}>
              <Image
                src="/icons/about/steps.svg"
                alt=""
                width={48}
                height={48}
              />
              <h3 className={styles.title}>Маленькі кроки щодня</h3>
              <p className={styles.itemText}>
                Ми показуємо, як прості дії — від ранкового запису в нотатнику
                до 10-хвилинної прогулянки — можуть змінювати життя.
              </p>
            </li>
            <li className={styles.item}>
              <Image
                src="/icons/about/balance.svg"
                alt=""
                width={48}
                height={48}
              />
              <h3 className={styles.title}>Баланс без стресу</h3>
              <p className={styles.itemText}>
                Жодних виснажливих порад. Лише корисні практики, які легко
                вплітаються у твій ритм і справді працюють.
              </p>
            </li>
          </ul>
        </div>
      </Container>
    </section>
  );
};

export default About;
