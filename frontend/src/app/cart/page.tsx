import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './cart.module.css';
import Link from 'next/link';

export default function CartPage() {
    return (
        <main>
            <Navbar />
            <div className="container" style={{ paddingTop: '60px', paddingBottom: '80px' }}>
                <h1 style={{ marginBottom: '40px' }}>Your Shopping Bag</h1>

                <div className={styles.cartContent}>
                    <div className={styles.cartItems}>
                        <div className={`card ${styles.emptyCart}`}>
                            <h3>Your cart is empty</h3>
                            <p>Looks like you haven't added anything to your cart yet.</p>
                            <Link href="/products" className="btn btn-primary">Start Shopping</Link>
                        </div>
                    </div>

                    <div className={styles.cartSummary}>
                        <div className={`card ${styles.summaryCard}`}>
                            <h3>Order Summary</h3>
                            <div className={styles.summaryRow}>
                                <span>Subtotal</span>
                                <span>₹0.00</span>
                            </div>
                            <div className={styles.summaryRow}>
                                <span>Shipping</span>
                                <span>Calculated at checkout</span>
                            </div>
                            <hr className={styles.divider} />
                            <div className={`${styles.summaryRow} ${styles.total}`}>
                                <span>Total</span>
                                <span>₹0.00</span>
                            </div>
                            <button className="btn btn-primary" style={{ width: '100%', marginTop: '24px' }} disabled>
                                Checkout
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
