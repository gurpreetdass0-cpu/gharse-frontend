import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from '../login/login.module.css';
import Link from 'next/link';

export default function SignupPage() {
    return (
        <main>
            <Navbar />
            <div className={`container ${styles.loginContainer}`}>
                <div className={`card ${styles.loginCard}`}>
                    <h2>Join GharSe</h2>
                    <p>Start your journey with us today</p>

                    <form className={styles.form}>
                        <div className={styles.formGroup}>
                            <label>Full Name</label>
                            <input type="text" placeholder="Enter your name" required />
                        </div>
                        <div className={styles.formGroup}>
                            <label>Email Address</label>
                            <input type="email" placeholder="Enter your email" required />
                        </div>
                        <div className={styles.formGroup}>
                            <label>Password</label>
                            <input type="password" placeholder="Create a password" required />
                        </div>
                        <div className={styles.formGroup}>
                            <label>Role</label>
                            <select style={{ padding: '12px', borderRadius: '8px', border: '1px solid rgba(141, 110, 99, 0.2)' }}>
                                <option value="customer">Customer</option>
                                <option value="vendor">Vendor</option>
                            </select>
                        </div>
                        <button type="submit" className="btn btn-primary">Sign Up</button>
                    </form>

                    <div className={styles.authLinks}>
                        <p>Already have an account? <Link href="/login">Login</Link></p>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
