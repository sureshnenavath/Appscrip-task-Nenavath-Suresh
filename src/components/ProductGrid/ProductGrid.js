import { useState, useEffect } from 'react';
import ProductCard from '../ProductCard/ProductCard';
import Sidebar from '../Sidebar/Sidebar';
import styles from './ProductGrid.module.css';

export default function ProductGrid({ initialProducts }) {
  const [products, setProducts] = useState(initialProducts);
  const [filteredProducts, setFilteredProducts] = useState(initialProducts);
  const [sortBy, setSortBy] = useState('RECOMMENDED');
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [showCustomizable, setShowCustomizable] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState({});

  useEffect(() => {
    filterAndSortProducts();
  }, [products, sortBy, showCustomizable, activeFilters]);

  const filterAndSortProducts = () => {
    let filtered = [...products];

    
    const filterKeys = Object.keys(activeFilters || {}).filter(k => (activeFilters[k] || []).length > 0);
    if (filterKeys.length > 0) {
      filtered = filtered.filter((p) => {
        
        return filterKeys.every((key) => {
          const selected = activeFilters[key];
          if (!selected || selected.length === 0) return true;

          if (key === 'category') {
            return selected.includes(p.category);
          }

          
          const hay = (p.title + ' ' + (p.description || '')).toLowerCase();
          return selected.some(s => hay.includes(s.toLowerCase()));
        });
      });
    }

    
    switch (sortBy) {
      case 'PRICE_LOW_HIGH':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'PRICE_HIGH_LOW':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'NEWEST_FIRST':
        filtered.reverse();
        break;
      case 'POPULAR':
        filtered.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
        break;
      default:
        break;
    }

    setFilteredProducts(filtered);
    console.log('filterAndSortProducts -> activeFilters:', activeFilters, 'resultCount:', filtered.length);
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  const toggleFilter = () => {
    console.log('toggleFilter ->', !isFilterOpen);
    setIsFilterOpen(!isFilterOpen);
  };

  return (
    <div className={styles.productGridSection}>
      <div className="container">
        <div className={styles.gridContainer}>
          
          <Sidebar
            isOpen={isFilterOpen}
            onClose={() => setIsFilterOpen(false)}
            showCustomizable={showCustomizable}
            setShowCustomizable={setShowCustomizable}
            activeFilters={activeFilters}
            setActiveFilters={setActiveFilters}
            categories={[...new Set(products.map(p => p.category))]}
          />

          
          <div className={styles.mainContent}>
            
            <div className={styles.mobileBreadcrumb}>
              <span>HOME | SHOP</span>
            </div>

            
            <div className={styles.toolbar}>
              <div className={styles.toolbarLeft}>
                <span className={styles.itemCount}>
                  {filteredProducts.length} ITEMS
                </span>
                <button
                  type="button"
                  className={styles.filterToggle}
                  onClick={toggleFilter}
                  aria-label={isFilterOpen ? 'Hide filters' : 'Show filters'}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M4 8L8 4L12 8H4Z" transform="rotate(-90 8 8)"/>
                  </svg>
                  <span>{isFilterOpen ? 'HIDE' : 'SHOW'} FILTER</span>
                </button>
              </div>

              <div className={styles.toolbarRight}>
                <div
                  className={styles.sortWrap}
                  tabIndex={0}
                  onBlur={() => setIsSortOpen(false)}
                >
                  <button
                    type="button"
                    className={styles.sortButton}
                    onClick={() => setIsSortOpen(prev => !prev)}
                    aria-haspopup="listbox"
                    aria-expanded={isSortOpen}
                  >
                    <span className={styles.sortLabel}>{sortBy.replace(/_/g, ' ')}</span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
                      <path d="M4 6l4 4 4-4H4z"/>
                    </svg>
                  </button>

                  {isSortOpen && (
                    <ul className={styles.sortMenu} role="listbox" aria-label="Sort options">
                      <li
                        role="option"
                        className={`${styles.sortOption} ${sortBy === 'RECOMMENDED' ? styles.sortOptionActive : ''}`}
                        onClick={() => { setSortBy('RECOMMENDED'); setIsSortOpen(false); }}
                      >
                        <span>RECOMMENDED</span>
                        {sortBy === 'RECOMMENDED' && (
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className={styles.checkIcon}>
                            <path d="M6 10.5L3.5 8 2.5 9l3.5 3.5L13.5 4 12.5 3z" />
                          </svg>
                        )}
                      </li>
                      <li
                        role="option"
                        className={`${styles.sortOption} ${sortBy === 'NEWEST_FIRST' ? styles.sortOptionActive : ''}`}
                        onClick={() => { setSortBy('NEWEST_FIRST'); setIsSortOpen(false); }}
                      >
                        <span>NEWEST FIRST</span>
                        {sortBy === 'NEWEST_FIRST' && (
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className={styles.checkIcon}>
                            <path d="M6 10.5L3.5 8 2.5 9l3.5 3.5L13.5 4 12.5 3z" />
                          </svg>
                        )}
                      </li>
                      <li
                        role="option"
                        className={`${styles.sortOption} ${sortBy === 'POPULAR' ? styles.sortOptionActive : ''}`}
                        onClick={() => { setSortBy('POPULAR'); setIsSortOpen(false); }}
                      >
                        <span>POPULAR</span>
                        {sortBy === 'POPULAR' && (
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className={styles.checkIcon}>
                            <path d="M6 10.5L3.5 8 2.5 9l3.5 3.5L13.5 4 12.5 3z" />
                          </svg>
                        )}
                      </li>
                      <li
                        role="option"
                        className={`${styles.sortOption} ${sortBy === 'PRICE_HIGH_LOW' ? styles.sortOptionActive : ''}`}
                        onClick={() => { setSortBy('PRICE_HIGH_LOW'); setIsSortOpen(false); }}
                      >
                        <span>PRICE : HIGH TO LOW</span>
                        {sortBy === 'PRICE_HIGH_LOW' && (
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className={styles.checkIcon}>
                            <path d="M6 10.5L3.5 8 2.5 9l3.5 3.5L13.5 4 12.5 3z" />
                          </svg>
                        )}
                      </li>
                      <li
                        role="option"
                        className={`${styles.sortOption} ${sortBy === 'PRICE_LOW_HIGH' ? styles.sortOptionActive : ''}`}
                        onClick={() => { setSortBy('PRICE_LOW_HIGH'); setIsSortOpen(false); }}
                      >
                        <span>PRICE : LOW TO HIGH</span>
                        {sortBy === 'PRICE_LOW_HIGH' && (
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className={styles.checkIcon}>
                            <path d="M6 10.5L3.5 8 2.5 9l3.5 3.5L13.5 4 12.5 3z" />
                          </svg>
                        )}
                      </li>
                    </ul>
                  )}
                </div>
              </div>
            </div>

            
            <div className={styles.mobileCustomizable}>
              <label className={styles.customizableLabel}>
                <input
                  type="checkbox"
                  checked={showCustomizable}
                  onChange={(e) => setShowCustomizable(e.target.checked)}
                  className={styles.checkbox}
                />
                <span>CUSTOMIZABLE</span>
              </label>
            </div>

            
            <div className={styles.productsGrid}>
              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isNew={index === 0}
                  isOutOfStock={index === 1}
                />
              ))}
            </div>

            
            {filteredProducts.length === 0 && (
              <div className={styles.noProducts}>
                <p>No products found matching your criteria.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}