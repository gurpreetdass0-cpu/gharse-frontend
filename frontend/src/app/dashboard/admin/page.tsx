import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './dashboard.module.css';

export default function AdminDashboard() {
    return (
        <main>
            <Navbar />
            <div className="container" style={{ paddingTop: '60px', paddingBottom: '80px' }}>
                <div className={styles.dashboardHeader}>
                    <h1>Admin Dashboard</h1>
                </div>

                <div className={styles.statsGrid}>
                    <div className={`card ${styles.statCard}`}>
                        <h3>Total Vendors</h3>
                        <p className={styles.statValue}>15</p>
                    </div>
                    <div className={`card ${styles.statCard}`}>
                        <h3>Pending Approvals</h3>
                        <p className={styles.statValue}>3</p>
                    </div>
                    <div className={`card ${styles.statCard}`}>
                        <h3>Total Products</h3>
                        <p className={styles.statValue}>72</p>
                    </div>
                    <div className={`card ${styles.statCard}`}>
                        <h3>Total Revenue</h3>
                        <p className={styles.statValue}>₹48,200</p>
                    </div>
                </div>

                <h2 style={{ margin: '40px 0 24px' }}>Pending Vendor Approvals</h2>
                <div className={`card ${styles.tableCard}`}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Shop Name</th>
                                <th>Owner Name</th>
                                <th>Location</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Rajput Foods</td>
                                <td>Vikram Singh</td>
                                <td>Jodhpur, Rajasthan</td>
                                <td>
                                    <button className={styles.actionBtn}>Approve</button>
                                    <button className={styles.actionBtn} style={{ color: '#d32f2f', marginLeft: '16px' }}>Reject</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <Footer />
        </main>
    );
}
