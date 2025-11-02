import { useState, useEffect } from 'react';
import styles from './Sidebar.module.css';

const filterCategories = [
  {
    name: 'IDEAL FOR',
    key: 'idealFor',
    options: ['Men', 'Women', 'Baby & Kids']
  },
  {
    name: 'OCCASION',
    key: 'occasion',
    options: ['Casual', 'Formal', 'Party', 'Sports']
  },
  {
    name: 'WORK',
    key: 'work',
    options: ['Office', 'Remote', 'Outdoor']
  },
  {
    name: 'FABRIC',
    key: 'fabric',
    options: ['Cotton', 'Polyester', 'Silk', 'Wool']
  },
  {
    name: 'SEGMENT',
    key: 'segment',
    options: ['Premium', 'Budget', 'Luxury']
  },
  {
    name: 'SUITABLE FOR',
    key: 'suitableFor',
    options: ['Summer', 'Winter', 'All Season']
  },
  {
    name: 'RAW MATERIALS',
    key: 'rawMaterials',
    options: ['Organic', 'Synthetic', 'Recycled']
  },
  {
    name: 'PATTERN',
    key: 'pattern',
    options: ['Solid', 'Printed', 'Striped', 'Checked']
  }
];

export default function Sidebar({
  isOpen,
  onClose,
  showCustomizable,
  setShowCustomizable,
  activeFilters,
  setActiveFilters,
  categories = [] 
}) {
  
  useEffect(() => {
    console.log('Sidebar isOpen ->', isOpen);
  }, [isOpen]);
  const [expandedFilters, setExpandedFilters] = useState({});

  const toggleFilterExpand = (key) => {
    setExpandedFilters(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleFilterChange = (category, option) => {
    setActiveFilters(prev => {
      const current = prev[category] || [];
      const updated = current.includes(option)
        ? current.filter(item => item !== option)
        : [...current, option];
      const next = {
        ...prev,
        [category]: updated
      };
      console.log('handleFilterChange ->', category, option, 'next filters:', next);
      return next;
    });
  };

  const unselectAll = (category) => {
    setActiveFilters(prev => {
      const next = {
        ...prev,
        [category]: []
      };
      console.log('unselectAll ->', category, next);
      return next;
    });
  };

  
  const mergedFilterCategories = [
    ...(categories.length
      ? [{ name: 'CATEGORY', key: 'category', options: categories }]
      : []),
    ...filterCategories,
  ];

  
  const asideStyle = isOpen ? { transform: 'translateX(0)', display: 'block' } : undefined;

  return (
    <>
      
      {isOpen && (
        <div className={styles.overlay} onClick={onClose}></div>
      )}

  
  <aside style={asideStyle} className={`${styles.sidebar} ${isOpen ? styles.sidebarOpen : ''}`}>
        
        <button className={styles.closeButton} onClick={onClose} aria-label="Close filters">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div className={styles.sidebarContent}>
          
          <div className={styles.customizableSection}>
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

          
          {mergedFilterCategories.map((category) => (
            <div key={category.key} className={styles.filterCategory}>
              <button
                onClick={() => toggleFilterExpand(category.key)}
                className={styles.categoryHeader}
                aria-expanded={expandedFilters[category.key]}
              >
                <span className={styles.categoryName}>{category.name}</span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className={`${styles.chevron} ${expandedFilters[category.key] ? styles.chevronUp : ''}`}
                >
                  <path d="M5 7.5l5 5 5-5H5z"/>
                </svg>
              </button>

              {expandedFilters[category.key] && (
                <div className={styles.categoryOptions}>
                  <div className={styles.allOption}>All</div>
                  <button
                    onClick={() => unselectAll(category.key)}
                    className={styles.unselectAll}
                  >
                    Unselect all
                  </button>

                  {category.options.map(option => {
                    const isChecked = activeFilters[category.key]?.includes(option);
                    return (
                      <label key={option} className={styles.optionLabel}>
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleFilterChange(category.key, option)}
                          className={styles.optionCheckbox}
                        />
                        <span>{option}</span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </aside>
    </>
  );
}