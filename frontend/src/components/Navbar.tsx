'use client';

import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className="sticky-nav">
      <div className={`${styles.navContainer} container`}>
        <Link href="/" className={styles.logo}>
          <img src="/images/logo.png" alt="GharSe Logo" className={styles.logoImage} />
        </Link>
        <div className={styles.navLinks}>
          <Link href="/vendors">Shops</Link>
          <Link href="/products">Products</Link>

          <Link href="/cart" className={styles.cartLink}>
            <div className={styles.cartIconWrapper}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" />
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.56-7.43H5.12" />
              </svg>
              <span className={styles.cartBadge}>0</span>
            </div>
          </Link>
          <Link href="/vendor/dashboard" className="btn" style={{ fontSize: '0.9rem', color: 'var(--primary)', fontWeight: '600', padding: '10px 16px', background: 'var(--bg-cream)', borderRadius: '12px' }}>Dashboard</Link>
          <Link href="/login" className="btn btn-primary">Login</Link>
        </div>
      </div>
    </nav>
  );
}
