import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import styles from '../page.module.css';

// Mock data
const products = [
    { id: '101', name: 'Maa Di Rasoi Mango Pickle', price: 250, image: '/images/mango-pickle.png', vendorName: 'Maa Di Rasoi', category: 'Homemade Pickles' },
    { id: '102', name: 'Shree Annapurna Besan Laddoo', price: 400, image: '/images/ladoo.png', vendorName: 'Shree Annapurna Sweets', category: 'Traditional Sweets' },
    { id: '103', name: 'OvenFresh Chocolate Cake', price: 600, image: '/images/sourdough.png', vendorName: 'OvenFresh by Neha', category: 'Bakery Items' },
    { id: '104', name: 'Swad South Idli Podi', price: 200, image: '/images/papad.png', vendorName: 'Swad South Kitchen', category: 'Regional Snacks' },
    { id: '105', name: 'Healthy Harvest Ragi Cookies', price: 280, image: '/images/granola.png', vendorName: 'Healthy Harvest', category: 'Organic Products' },
    { id: '106', name: 'Bengali Bhoj Sandesh', price: 450, image: '/images/ladoo.png', vendorName: 'Bengali Bhoj', category: 'Traditional Sweets' },
    { id: '107', name: 'Village Flavours Garlic Chutney', price: 150, image: '/images/mango-pickle.png', vendorName: 'Village Flavours', category: 'Homemade Pickles' },
    { id: '108', name: 'Spice & Soul Biryani Masala', price: 250, image: '/images/papad.png', vendorName: 'Spice & Soul', category: 'Regional Snacks' },
    { id: '109', name: 'Kerala Banana Chips', price: 180, image: '/images/papad.png', vendorName: 'Kerala Home Delights', category: 'Regional Snacks' },
    { id: '110', name: 'Honey Roots Wild Honey', price: 500, image: '/images/granola.png', vendorName: 'Honey Roots', category: 'Organic Products' },
];

export default function ProductsPage() {
    return (
        <main>
            <Navbar />
            <div className="container" style={{ paddingTop: '40px' }}>
                <header className={styles.sectionHeader}>
                    <div>
                        <h1>All Products</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Explore handcrafted delicacies from our verified producers.</p>
                    </div>
                </header>

                <div className={styles.grid}>
                    {products.map(product => (
                        <ProductCard key={product.id} {...product} />
                    ))}
                </div>
            </div>
            <Footer />
        </main>
    );
}
