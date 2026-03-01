import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './login.module.css';
import Link from 'next/link';

export default function LoginPage() {
    return (
        <main>
            <Navbar />
            <div className={`container ${styles.loginContainer}`}>
                <div className={`card ${styles.loginCard}`}>
                    <h2>Welcome Back</h2>
                    <p>Login to your GharSe account</p>

                    <form className={styles.form}>
                        <div className={styles.formGroup}>
                            <label>Email Address</label>
                            <input type="email" placeholder="Enter your email" required />
                        </div>
                        <div className={styles.formGroup}>
                            <label>Password</label>
                            <input type="password" placeholder="Enter your password" required />
                        </div>
                        <button type="submit" className="btn btn-primary">Login</button>
                    </form>

                    <div className={styles.authLinks}>
                        <p>Don't have an account? <Link href="/signup">Sign Up</Link></p>
                        <Link href="/vendor-onboarding" className={styles.vendorLink}>Become a Vendor</Link>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
