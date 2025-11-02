import { useState } from 'react';
import styles from './ProductCard.module.css';

export default function ProductCard({ product, isNew, isOutOfStock }) {
  const [isFavorite, setIsFavorite] = useState(false);

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  
  const imageAlt = `${product.title} - ${product.category} product image`;

  return (
    <article className={styles.productCard}>
      <div className={styles.imageContainer}>
        {isNew && (
          <div className={styles.badge}>NEW PRODUCT</div>
        )}
        {isOutOfStock && (
          <div className={styles.badge}>OUT OF STOCK</div>
        )}
        
        <img
          src={product.image}
          alt={imageAlt}
          className={styles.productImage}
          loading="lazy"
        />
        
        <button
          onClick={toggleFavorite}
          className={styles.favoriteButton}
          aria-label={isFavorite ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill={isFavorite ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
            className={isFavorite ? styles.favoriteActive : ''}
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>

      <div className={styles.productInfo}>
        <h3 className={styles.productTitle}>{product.title}</h3>
        
        <p className={styles.priceInfo}>
          <a href="/signin" className={styles.signInLink}>Sign in</a> or Create an account to see pricing
        </p>

        {isFavorite && (
          <div className={styles.wishlistIndicator}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            <span>WISHLIST</span>
          </div>
        )}
      </div>
    </article>
  );
}