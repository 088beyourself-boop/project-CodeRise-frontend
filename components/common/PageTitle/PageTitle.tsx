import type { ComponentPropsWithoutRef } from 'react';
import styles from './PageTitle.module.css';

type PageTitleProps = ComponentPropsWithoutRef<'h1'>;

export function PageTitle({ className = '', ...props }: PageTitleProps) {
  const classes = [styles.title, className].filter(Boolean).join(' ');

  return <h1 className={classes} {...props} />;
}
