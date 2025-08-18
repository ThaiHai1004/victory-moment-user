'use client';

import { Link } from '@/i18n/navigation';
import { RootState } from '@/store/store';
import { useTranslations } from 'next-intl';
import { useSelector } from 'react-redux';

export default function AboutPage() {
  const t = useTranslations('AboutPage');
  const profile = useSelector((state: RootState) => state.authUser.current);

  console.log('profile ===>', profile);

  return (
    <div>
      <h1>{t('title')}</h1>
      <Link href="/about">{t('des')}</Link>
    </div>
  );
}
