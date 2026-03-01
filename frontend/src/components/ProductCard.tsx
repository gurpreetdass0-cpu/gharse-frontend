import styles from './ProductCard.module.css';

interface ProductCardProps {
    id: string;
    name: string;
    price: number;
    image: string;
    vendorName: string;
    category: string;
}

export default function ProductCard({ name, price, image, vendorName, category }: ProductCardProps) {
    return (
        <div className={`card ${styles.productCard}`}>
            <div className={styles.imageWrapper}>
                <img src={image || '/placeholder-food.jpg'} alt={name} />
                <span className={styles.categoryTag}>{category}</span>
            </div>
            <div className={styles.productInfo}>
                <p className={styles.vendorName}>{vendorName}</p>
                <h3 className={styles.productName}>{name}</h3>
                <div className={styles.productFooter}>
                    <span className={styles.price}>₹{price}</span>
                    <button className={`btn btn-primary ${styles.addToCartBtn}`}>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
}
