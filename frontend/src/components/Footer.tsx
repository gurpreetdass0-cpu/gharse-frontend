import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.footerContent}>
                    <div className={styles.footerBrand}>
                        <img src="/images/logo.png" alt="GharSe Logo" className={styles.footerLogo} />
                        <p>Bringing homemade goodness from local kitchens to your doorstep.</p>
                    </div>
                    <div className={styles.footerLinks}>
                        <div>
                            <h4>Marketplace</h4>
                            <ul>
                                <li><Link href="/vendors">Browse Shops</Link></li>
                                <li><Link href="/products">All Products</Link></li>
                                <li><Link href="/#categories">Categories</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4>For Partners</h4>
                            <ul>
                                <li><Link href="/become-vendor">Become a Vendor</Link></li>
                                <li>Vendor Dashboard</li>
                            </ul>
                        </div>
                        <div>
                            <h4>Contact</h4>
                            <ul>
                                <li><Link href="/support">Support</Link></li>
                                <li><Link href="/terms">Terms of Service</Link></li>
                                <li><Link href="/privacy">Privacy Policy</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={styles.footerBottom}>
                    <p>&copy; {new Date().getFullYear()} GharSe. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
