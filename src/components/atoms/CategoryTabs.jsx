import React from 'react';
import '../../css/CategoryTabs.css';
import Button from './Buttons/Button';

function CategoryTabs({
  categories,
  selectedCategory,
  onSelectCategory,
  className = '',
  variant = 'outline',
}) {
  return (
    <div className={`category-tabs ${variant} ${className}`.trim()}>
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={`tab-btn ${selectedCategory === category ? 'active' : ''}`}
          onClick={() => onSelectCategory(category)}
        >
          {category}
        </button>

      ))}
    </div>
  );
}

export default CategoryTabs;