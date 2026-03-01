import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './info.module.css';

export default function TermsPage() {
    return (
        <main>
            <Navbar />
            <section className={styles.infoHero}>
                <div className="container">
                    <h1>Terms & Conditions</h1>
                    <p>Please read these terms carefully before using our platform.</p>
                </div>
            </section>

            <section className="container" style={{ padding: '80px 20px' }}>
                <div className={styles.infoText}>
                    <h2>1. Acceptance of Terms</h2>
                    <p>By accessing and using GharSe, you agree to be bound by these Terms and Conditions and all applicable laws and regulations.</p>

                    <h2>2. Use License</h2>
                    <p>GharSe grants you a limited, non-exclusive, non-transferable license to search for and purchase products listed on the platform.</p>

                    <h2>3. Vendor Responsibilities</h2>
                    <p>Vendors are responsible for the quality, safety, and legality of the items they list, as well as the accuracy of their descriptions.</p>

                    <h2>4. Customer Conduct</h2>
                    <p>Customers agree to provide accurate information and to use the platform only for lawful purposes.</p>

                    <h2>5. Limitation of Liability</h2>
                    <p>GharSe is a marketplace and is not directly responsible for the products sold by individual vendors.</p>
                </div>
            </section>
            <Footer />
        </main>
    );
}
