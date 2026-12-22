import { Suspense } from 'react';
import { AuthenticatedJoin } from './sections/Join/AuthenticatedJoin';
import { Join } from './sections/Join/Join';
import { OurAuthors } from './sections/OurAuthors/OurAuthors';
import { Popular } from './sections/Popular/Popular';
import styles from './HomePage.module.css';

export function HomePage() {
  return (
    <div className={styles.home}>
      {/* TODO: Integrate Hero */}
      {/* TODO: Integrate About */}
      <Popular />
      <OurAuthors />
      <Suspense fallback={<Join isAuthenticated={false} />}>
        <AuthenticatedJoin />
      </Suspense>
    </div>
  );
}
