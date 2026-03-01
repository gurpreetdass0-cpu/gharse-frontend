import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './dashboard.module.css';
import Link from 'next/link';

export default function VendorDashboard() {
    // Mock statistics
    const stats = [
        { label: 'Total Sales', value: '₹45,280', icon: '💰', trend: '+12.5% vs last month' },
        { label: 'Total Orders', value: '128', icon: '📦', trend: '+8.2% vs last month' },
        { label: 'Store Interactions', value: '2,450', icon: '👀', trend: '+25.4% vs last month' },
        { label: 'Avg. Rating', value: '4.8/5', icon: '⭐', trend: 'from 42 reviews' },
    ];

    const recentOrders = [
        { id: '#ORD-7721', customer: 'Rahul S.', date: 'Oct 24, 2023', amount: '₹850', status: 'Delivered' },
        { id: '#ORD-7722', customer: 'Priya K.', date: 'Oct 25, 2023', amount: '₹1,200', status: 'Processing' },
        { id: '#ORD-7723', customer: 'Amit V.', date: 'Oct 25, 2023', amount: '₹450', status: 'Shipped' },
        { id: '#ORD-7724', customer: 'Sneha M.', date: 'Oct 26, 2023', amount: '₹2,100', status: 'Processing' },
    ];

    const topProducts = [
        { name: 'Spicy Mango Pickle', sales: 45, revenue: '₹11,250', stock: 12 },
        { name: 'Garlic Papad (Large)', sales: 32, revenue: '₹3,840', stock: 45 },
        { name: 'Traditional Ladoo', sales: 28, revenue: '₹12,600', stock: 8 },
    ];

    return (
        <main className={styles.dashboardPage}>
            <Navbar />

            <div className={`${styles.dashboardContainer} container`}>
                {/* Sidebar */}
                <aside className={styles.sidebar}>
                    <nav>
                        <Link href="/vendor/dashboard" className={styles.activeNavItem}>Dashboard</Link>
                        <Link href="/vendor/products">My Products</Link>
                        <Link href="/vendor/orders">Orders</Link>
                        <Link href="/vendor/interactions">Interactions</Link>
                        <Link href="/vendor/profile">Store Profile</Link>
                    </nav>
                </aside>

                {/* content */}
                <section className={styles.content}>
                    <header className={styles.dashboardHeader}>
                        <div>
                            <h1>Store Overview</h1>
                            <p>Welcome back, <strong>Dadi's Special Pickles</strong>!</p>
                        </div>
                        <button className="btn btn-primary">+ Add New Product</button>
                    </header>

                    {/* Stats Grid */}
                    <div className={styles.statsGrid}>
                        {stats.map((stat, index) => (
                            <div key={index} className={styles.statCard}>
                                <div className={styles.statIcon}>{stat.icon}</div>
                                <div className={styles.statInfo}>
                                    <label>{stat.label}</label>
                                    <h3>{stat.value}</h3>
                                    <span className={stat.trend.includes('+') ? styles.trendUp : styles.trendNeutral}>
                                        {stat.trend}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={styles.dashboardGrid}>
                        {/* Recent Orders */}
                        <div className={styles.card}>
                            <div className={styles.cardHeader}>
                                <h2>Recent Orders</h2>
                                <Link href="/vendor/orders">View All</Link>
                            </div>
                            <div className={styles.tableWrapper}>
                                <table className={styles.table}>
                                    <thead>
                                        <tr>
                                            <th>Order ID</th>
                                            <th>Customer</th>
                                            <th>Amount</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {recentOrders.map(order => (
                                            <tr key={order.id}>
                                                <td>{order.id}</td>
                                                <td>{order.customer}</td>
                                                <td>{order.amount}</td>
                                                <td><span className={`${styles.badge} ${styles[order.status.toLowerCase()]}`}>{order.status}</span></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Top Products */}
                        <div className={styles.card}>
                            <div className={styles.cardHeader}>
                                <h2>Top Performing Products</h2>
                                <Link href="/vendor/products">Manage</Link>
                            </div>
                            <div className={styles.productList}>
                                {topProducts.map((product, index) => (
                                    <div key={index} className={styles.productItem}>
                                        <div className={styles.productInfo}>
                                            <h4>{product.name}</h4>
                                            <p>{product.sales} sales • {product.revenue} revenue</p>
                                        </div>
                                        <div className={styles.productStock}>
                                            <span className={product.stock < 10 ? styles.lowStock : ''}>
                                                {product.stock} in stock
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <Footer />
        </main>
    );
}
