import { Suspense } from 'react';
import { AuthenticatedJoin } from './sections/Join/AuthenticatedJoin';
import { Join } from './sections/Join/Join';
import { OurAuthors } from './sections/OurAuthors/OurAuthors';
import { Popular } from './sections/Popular/Popular';
import styles from './HomePage.module.css';
import Hero from './sections/Hero/Hero';
import About from './sections/About/About';

export function HomePage() {
  return (
    <div className={styles.home}>
      <Hero />
      <About />
      <Popular />
      <OurAuthors />
      <Suspense fallback={<Join isAuthenticated={false} />}>
        <AuthenticatedJoin />
      </Suspense>
    </div>
  );
}
