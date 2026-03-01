import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './info.module.css';

export default function SupportPage() {
    return (
        <main>
            <Navbar />
            <section className={styles.infoHero}>
                <div className="container">
                    <h1>Customer Support</h1>
                    <p>We're here to help you with any questions or concerns.</p>
                </div>
            </section>

            <section className="container" style={{ padding: '80px 20px' }}>
                <div className={styles.infoContent}>
                    <h2>How can we help?</h2>
                    <div className={styles.supportGrid}>
                        <div className={styles.supportCard}>
                            <h3>Orders & Shipping</h3>
                            <p>Questions about your recent order or delivery status? Email us at <strong>orders@gharse.com</strong></p>
                        </div>
                        <div className={styles.supportCard}>
                            <h3>Vendor Inquiries</h3>
                            <p>Interested in selling on GharSe or need help with your dashboard? Contact <strong>vendors@gharse.com</strong></p>
                        </div>
                        <div className={styles.supportCard}>
                            <h3>General Questions</h3>
                            <p>For everything else, feel free to reach out to <strong>hello@gharse.com</strong></p>
                        </div>
                    </div>

                    <div className={styles.faqSection}>
                        <h2>Frequently Asked Questions</h2>
                        <div className={styles.faqItem}>
                            <h4>What is the delivery time?</h4>
                            <p>Most orders are delivered within 2-4 business days, depending on your location and the vendor's production schedule.</p>
                        </div>
                        <div className={styles.faqItem}>
                            <h4>How do I track my order?</h4>
                            <p>You can track your order status in your account dashboard under 'Order History'.</p>
                        </div>
                        <div className={styles.faqItem}>
                            <h4>What is the return policy?</h4>
                            <p>Since most items are fresh food products, we typically do not accept returns. However, if there's an issue with your order, please contact us immediately.</p>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
}
