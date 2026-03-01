import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './page.module.css';

export default function BecomeVendor() {
    return (
        <main>
            <Navbar />

            <section className={styles.registrationHero}>
                <div className="container">
                    <h1>Start Your Business with GharSe</h1>
                    <p>Join our community of 15+ local artisans and share your homemade goodness with the world.</p>
                </div>
            </section>

            <section className={`${styles.formSection} container`}>
                <div className={styles.formContainer}>
                    <div className={styles.formHeader}>
                        <h2>Vendor Registration</h2>
                        <p>Tell us about yourself and your amazing brand.</p>
                    </div>

                    <form className={styles.registrationForm}>
                        <div className={styles.formGroup}>
                            <h3>Personal Information</h3>
                            <div className={styles.inputRow}>
                                <div className={styles.inputField}>
                                    <label htmlFor="fullName">Full Name</label>
                                    <input type="text" id="fullName" placeholder="e.g. Aditi Sharma" required />
                                </div>
                                <div className={styles.inputField}>
                                    <label htmlFor="email">Email Address</label>
                                    <input type="email" id="email" placeholder="aditi@example.com" required />
                                </div>
                            </div>
                            <div className={styles.inputField}>
                                <label htmlFor="phone">Phone Number</label>
                                <input type="tel" id="phone" placeholder="+91 XXXXX XXXXX" required />
                            </div>
                        </div>

                        <div className={styles.formGroup}>
                            <h3>Brand & Shop Details</h3>
                            <div className={styles.inputField}>
                                <label htmlFor="shopName">Shop/Brand Name</label>
                                <input type="text" id="shopName" placeholder="e.g. Aditi's Organic Spices" required />
                            </div>
                            <div className={styles.inputField}>
                                <label htmlFor="category">Category</label>
                                <select id="category" required>
                                    <option value="">Select a category</option>
                                    <option value="pickles">Homemade Pickles</option>
                                    <option value="sweets">Traditional Sweets</option>
                                    <option value="bakery">Bakery Items</option>
                                    <option value="snacks">Regional Snacks</option>
                                    <option value="organic">Organic Products</option>
                                </select>
                            </div>
                            <div className={styles.inputField}>
                                <label htmlFor="location">Location (City, State)</label>
                                <input type="text" id="location" placeholder="e.g. Mumbai, Maharashtra" required />
                            </div>
                            <div className={styles.inputField}>
                                <label htmlFor="description">Tell us about your products</label>
                                <textarea id="description" rows={4} placeholder="What makes your homemade food special?" required></textarea>
                            </div>
                            <div className={styles.inputField}>
                                <label htmlFor="links">Social Media or Website (Optional)</label>
                                <input type="url" id="links" placeholder="https://instagram.com/yourbrand" />
                            </div>
                        </div>

                        <div className={styles.agreement}>
                            <input type="checkbox" id="terms" required />
                            <label htmlFor="terms">I agree to the <span>Terms & Conditions</span> and <span>Vendor Policy</span> of GharSe.</label>
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '20px' }}>Apply to Become a Vendor</button>
                    </form>
                </div>
            </section>

            <Footer />
        </main>
    );
}
