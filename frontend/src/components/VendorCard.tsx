import Link from 'next/link';
import styles from './VendorCard.module.css';

interface VendorCardProps {
    id: string;
    shopName: string;
    description: string;
    location: string;
    image?: string;
}

export default function VendorCard({ id, shopName, description, location, image }: VendorCardProps) {
    return (
        <div className={`card ${styles.vendorCard}`}>
            <div className={styles.imageWrapper}>
                <img src={image || '/placeholder-shop.jpg'} alt={shopName} />
            </div>
            <div className={styles.vendorInfo}>
                <h3 className={styles.shopName}>{shopName}</h3>
                <p className={styles.location}>📍 {location}</p>
                <p className={styles.description}>{description}</p>
                <Link href={`/vendors/${id}`} className={`btn btn-primary ${styles.viewShopBtn}`}>
                    View Shop
                </Link>
            </div>
        </div>
    );
}
