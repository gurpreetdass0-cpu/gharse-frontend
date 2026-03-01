import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import VendorCard from '@/components/VendorCard';
import styles from '../page.module.css';

// Mock data
const vendors = [
    { id: '1', shopName: 'Maa Di Rasoi', description: 'Traditional homemade pickles prepared using mustard oil and age-old recipes.', location: 'Amritsar, Punjab', image: '/images/mango-pickle.png' },
    { id: '2', shopName: 'Shree Annapurna Sweets', description: 'Pure desi ghee sweets prepared fresh daily.', location: 'Jaipur, Rajasthan', image: '/images/ladoo.png' },
    { id: '3', shopName: 'OvenFresh by Neha', description: 'Eggless cakes and cookies made with premium ingredients.', location: 'Delhi', image: '/images/sourdough.png' },
    { id: '4', shopName: 'Swad South Kitchen', description: 'Authentic spice powders made traditionally.', location: 'Chennai, Tamil Nadu', image: '/images/papad.png' },
    { id: '5', shopName: 'Healthy Harvest', description: 'Millet-based and sugar-free homemade snacks.', location: 'Mumbai, Maharashtra', image: '/images/granola.png' },
    { id: '6', shopName: 'Bengali Bhoj', description: 'Authentic Bengali homemade desserts.', location: 'Kolkata, West Bengal', image: '/images/ladoo.png' },
    { id: '7', shopName: 'Village Flavours', description: 'Sun-dried, traditional chutneys & pickles.', location: 'Varanasi, Uttar Pradesh', image: '/images/mango-pickle.png' },
    { id: '8', shopName: 'Spice & Soul', description: 'Authentic Hyderabadi spice blends.', location: 'Hyderabad, Telangana', image: '/images/papad.png' },
    { id: '9', shopName: 'Kerala Home Delights', description: 'Kerala-style traditional products.', location: 'Kochi, Kerala', image: '/images/papad.png' },
    { id: '10', shopName: 'Desi Bites Kitchen', description: 'Fresh farsan and khakhra made daily.', location: 'Ahmedabad, Gujarat', image: '/images/papad.png' },
    { id: '11', shopName: 'Honey Roots', description: 'Raw forest honey collected from local farms.', location: 'Dehradun, Uttarakhand', image: '/images/granola.png' },
    { id: '12', shopName: 'Rasoi by Rekha', description: 'Fresh homemade spice mixes for daily cooking.', location: 'Bengaluru, Karnataka', image: '/images/papad.png' },
    { id: '14', shopName: 'Rural Basket', description: 'Homemade sev and spicy mixtures.', location: 'Indore, Madhya Pradesh', image: '/images/papad.png' },
    { id: '15', shopName: 'Eastern Essence', description: 'Authentic Assamese flavors made at home.', location: 'Guwahati, Assam', image: '/images/mango-pickle.png' },
    { id: '13', shopName: 'Mithaas Ghar', description: 'Handmade sweets inspired by Awadhi flavors.', location: 'Lucknow, Uttar Pradesh', image: '/images/ladoo.png' },
];

export default function VendorsPage() {
    return (
        <main>
            <Navbar />
            <div className="container" style={{ paddingTop: '40px' }}>
                <header className={styles.sectionHeader}>
                    <div>
                        <h1>All Shops</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Supporting local entrepreneurs through cottage industry.</p>
                    </div>
                </header>

                <div className={styles.grid}>
                    {vendors.map(vendor => (
                        <VendorCard key={vendor.id} {...vendor} />
                    ))}
                </div>
            </div>
            <Footer />
        </main>
    );
}
