import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './dashboard.module.css';

export default function VendorDashboard() {
    return (
        <main>
            <Navbar />
            <div className="container" style={{ paddingTop: '60px', paddingBottom: '80px' }}>
                <div className={styles.dashboardHeader}>
                    <h1>Vendor Dashboard</h1>
                    <button className="btn btn-primary">+ Add New Product</button>
                </div>

                <div className={styles.statsGrid}>
                    <div className={`card ${styles.statCard}`}>
                        <h3>Total Sales</h3>
                        <p className={styles.statValue}>₹12,450</p>
                    </div>
                    <div className={`card ${styles.statCard}`}>
                        <h3>Active Orders</h3>
                        <p className={styles.statValue}>5</p>
                    </div>
                    <div className={`card ${styles.statCard}`}>
                        <h3>Total Products</h3>
                        <p className={styles.statValue}>8</p>
                    </div>
                    <div className={`card ${styles.statCard}`}>
                        <h3>Customer Rating</h3>
                        <p className={styles.statValue}>4.8 ★</p>
                    </div>
                </div>

                <h2 style={{ margin: '40px 0 24px' }}>Recent Orders</h2>
                <div className={`card ${styles.tableCard}`}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Customer</th>
                                <th>Amount</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>#ORD-8821</td>
                                <td>Simran Dass</td>
                                <td>₹750</td>
                                <td><span className={styles.statusPending}>Pending</span></td>
                                <td><button className={styles.actionBtn}>View</button></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <Footer />
        </main>
    );
}
