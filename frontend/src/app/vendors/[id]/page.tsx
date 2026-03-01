import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import styles from '../../page.module.css';

// Mock data based on ID
const vendors = {
    '1': { shopName: 'Dadi\'s Special Pickles', description: 'Authentic Rajasthani pickles made with traditional recipes and love. Our recipes have been passed down through generations, ensuring every jar is filled with the true taste of Jaipur.', location: 'Jaipur, Rajasthan' },
};

const products = [
    { id: '101', name: 'Spicy Mango Pickle', price: 250, image: '', vendorName: 'Dadi\'s Special Pickles', category: 'Homemade Pickles' },
    { id: '106', name: 'Lemon Pickle (Sweet & Sour)', price: 200, image: '', vendorName: 'Dadi\'s Special Pickles', category: 'Homemade Pickles' },
    { id: '107', name: 'Green Chilli Pickle', price: 180, image: '', vendorName: 'Dadi\'s Special Pickles', category: 'Homemade Pickles' },
];

export default function VendorDetail({ params }: { params: { id: string } }) {
    const vendor = vendors[params.id as keyof typeof vendors] || vendors['1'];

    return (
        <main>
            <Navbar />
            <div className={`${styles.hero} ${styles.vendorHero}`} style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div className="container" style={{ textAlign: 'center', color: 'white' }}>
                    <h1 style={{ color: 'white' }}>{vendor.shopName}</h1>
                    <p style={{ fontSize: '1.2rem', marginTop: '16px' }}>📍 {vendor.location}</p>
                </div>
            </div>

            <div className="container" style={{ paddingTop: '60px', paddingBottom: '80px' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto 60px', textAlign: 'center' }}>
                    <h2 style={{ marginBottom: '20px' }}>About Our Shop</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8' }}>
                        {vendor.description}
                    </p>
                </div>

                <h2 style={{ marginBottom: '40px', textAlign: 'center' }}>Our Handcrafted Products</h2>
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
