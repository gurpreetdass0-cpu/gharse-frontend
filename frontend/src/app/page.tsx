import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import VendorCard from '@/components/VendorCard';
import Link from 'next/link';
import styles from './page.module.css';

// Mock data for initial render
const featuredVendors = [
  {
    id: '1',
    shopName: 'Maa Di Rasoi',
    description: 'Traditional homemade pickles prepared using mustard oil and age-old recipes.',
    location: 'Amritsar, Punjab',
    image: '/images/mango-pickle.png'
  },
  {
    id: '2',
    shopName: 'Shree Annapurna Sweets',
    description: 'Pure desi ghee sweets prepared fresh daily for all celebrations.',
    location: 'Jaipur, Rajasthan',
    image: '/images/ladoo.png'
  },
  {
    id: '3',
    shopName: 'OvenFresh by Neha',
    description: 'Eggless cakes and cookies made with premium ingredients and love.',
    location: 'Delhi',
    image: '/images/sourdough.png'
  }
];

const categories = [
  { name: 'Homemade Pickles', image: '/images/mango-pickle.png' },
  { name: 'Traditional Sweets', image: '/images/ladoo.png' },
  { name: 'Bakery Items', image: '/images/sourdough.png' },
  { name: 'Regional Snacks', image: '/images/papad.png' },
  { name: 'Organic Products', image: '/images/granola.png' }
];

export default function Home() {
  return (
    <main>
      <Navbar />

      <section className={styles.hero}>
        <div className={`container ${styles.heroContent}`}>
          <h1>Homemade Goodness, <br />Delivered to Your Door.</h1>
          <p>Discover authentic flavors from local cottage food producers in your community.</p>
          <div className={styles.ctaButtons}>
            <Link href="/vendors" className="btn btn-primary">Browse Shops</Link>
            <Link href="/products" className="btn" style={{ backgroundColor: 'white', color: 'var(--text-main)' }}>Shop Products</Link>
          </div>
        </div>
      </section>

      <section className={styles.brandStory}>
        <div className="container">
          <div className={styles.storyContent}>
            <h2>GharSe: Bridging the Gap from Home to Home</h2>
            <p>
              We are a marketplace built on love, heritage, and the authentic flavors of local Indian kitchens.
              Our mission is to empower cottage food producers—the homemakers and local artisans—by
              bringing their handcrafted delicacies directly to your doorstep.
            </p>
            <p>
              By choosing <strong>GharSe</strong>, you are not just buying food; you are supporting a family,
              preserving traditional recipes, and enjoying healthy, preservative-free goodness made
              with the same care you would use in your own home. Every bite is a taste of home.
            </p>
          </div>
        </div>
      </section>

      <section className={`${styles.section} container`}>
        <div className={styles.sectionHeader}>
          <div>
            <h2>Shop by Category</h2>
            <p style={{ color: 'var(--text-muted)' }}>Explore our diverse range of homemade delicacies</p>
          </div>
        </div>
        <div className={styles.categoriesGrid}>
          {categories.map(cat => (
            <div key={cat.name} className={styles.categoryCard} style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${cat.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              color: 'white'
            }}>
              <h3>{cat.name}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className={`${styles.section} container`}>
        <div className={styles.sectionHeader}>
          <div>
            <h2>Featured Vendors</h2>
            <p style={{ color: 'var(--text-muted)' }}>Hand-picked local shops you'll love</p>
          </div>
          <Link href="/vendors" style={{ color: 'var(--primary)', fontWeight: '600' }}>View All &rarr;</Link>
        </div>
        <div className={styles.grid}>
          {featuredVendors.map(vendor => (
            <VendorCard key={vendor.id} {...vendor} />
          ))}
        </div>
      </section>

      <section className={styles.vendorCta}>
        <div className="container">
          <div className={styles.ctaCard}>
            <div className={styles.ctaText}>
              <h2>Are you a food producer?</h2>
              <p>Join GharSe today and start selling your homemade delicacies to customers in your community.</p>
            </div>
            <Link href="/become-vendor" className="btn btn-primary" style={{ backgroundColor: 'white', color: 'var(--primary)', border: 'none' }}>
              Become a Vendor
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
