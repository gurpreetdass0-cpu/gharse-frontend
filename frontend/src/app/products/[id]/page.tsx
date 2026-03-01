import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './product.module.css';

export default function ProductDetail({ params }: { params: { id: string } }) {
    // Mock product
    const product = {
        id: params.id,
        name: 'Spicy Mango Pickle (500g)',
        price: 250,
        description: 'Our signature Spicy Mango Pickle is made using premium hand-picked raw mangoes, sun-dried spices, and pure mustard oil. It\'s the perfect accompaniment to parathas, rice, and snacks.',
        vendorName: 'Dadi\'s Special Pickles',
        category: 'Homemade Pickles',
        stock: 15,
        ingredients: ['Raw Mango', 'Mustard Oil', 'Fenugreek Seeds', 'Fennel Seeds', 'Turmeric', 'Red Chilli Powder', 'Salt']
    };

    return (
        <main>
            <Navbar />
            <div className="container" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
                <div className={styles.productLayout}>
                    <div className={styles.productImageWrapper}>
                        <div className={`card ${styles.mainImage}`}>
                            <div style={{ height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f0f0f0', fontSize: '1.5rem', color: '#999' }}>
                                Product Image (Premium Food Photo)
                            </div>
                        </div>
                    </div>

                    <div className={styles.productDetails}>
                        <p className={styles.category}>{product.category}</p>
                        <h1 className={styles.title}>{product.name}</h1>
                        <p className={styles.vendorLink}>by <span style={{ color: 'var(--primary)', fontWeight: '600' }}>{product.vendorName}</span></p>

                        <div className={styles.priceContainer}>
                            <span className={styles.price}>₹{product.price}</span>
                            <span className={styles.taxInfo}>Inclusive of all taxes</span>
                        </div>

                        <div className={styles.actions}>
                            <div className={styles.quantityPicker}>
                                <button>-</button>
                                <span>1</span>
                                <button>+</button>
                            </div>
                            <button className="btn btn-primary" style={{ flex: 1, padding: '16px' }}>Add to Cart</button>
                        </div>

                        <div className={styles.descriptionSection}>
                            <h3>Product Description</h3>
                            <p>{product.description}</p>
                        </div>

                        <div className={styles.productMeta}>
                            <h3>Ingredients</h3>
                            <p>{product.ingredients.join(', ')}</p>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
