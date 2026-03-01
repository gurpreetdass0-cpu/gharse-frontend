import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './info.module.css';

export default function PrivacyPage() {
    return (
        <main>
            <Navbar />
            <section className={styles.infoHero}>
                <div className="container">
                    <h1>Privacy Policy</h1>
                    <p>Your privacy is important to us. Here's how we protect your information.</p>
                </div>
            </section>

            <section className="container" style={{ padding: '80px 20px' }}>
                <div className={styles.infoText}>
                    <h2>1. Information We Collect</h2>
                    <p>We collect personal information such as your name, email address, and delivery address when you place an order or create an account.</p>

                    <h2>2. How We Use Your Information</h2>
                    <p>We use your information to process orders, improve our services, and communicate with you about your account and our offerings.</p>

                    <h2>3. Data Security</h2>
                    <p>We implement a variety of security measures to maintain the safety of your personal information.</p>

                    <h2>4. Third-Party Sharing</h2>
                    <p>We do not sell your personal information. We only share data with vendors and delivery partners as necessary to fulfill your orders.</p>

                    <h2>5. Your Choices</h2>
                    <p>You can update your personal information at any time through your account settings.</p>
                </div>
            </section>
            <Footer />
        </main>
    );
}
