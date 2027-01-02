import Link from 'next/link';
import styles from './MessageNoStories.module.css';

type MessageNoStoriesProps = {
  text: string;
  buttonText: string;
  href: '/articles' | '/new-article';
};

export function MessageNoStories({
  text,
  buttonText,
  href,
}: MessageNoStoriesProps) {
  return (
    <div className={styles.wrapper}>
      <p className={styles.text}>{text}</p>
      <Link className={styles.button} href={href}>
        {buttonText}
      </Link>
    </div>
  );
}
