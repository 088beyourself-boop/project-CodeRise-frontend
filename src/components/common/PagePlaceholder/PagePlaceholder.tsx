import { Container } from "../Container/Container";
import styles from "./PagePlaceholder.module.css";

type PagePlaceholderProps = Readonly<{
  title: string;
  description: string;
}>;

export function PagePlaceholder({
  title,
  description,
}: PagePlaceholderProps) {
  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.content}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.description}>{description}</p>
        </div>
      </Container>
    </section>
  );
}
