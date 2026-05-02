import { useState } from 'react';
import { menuCategories, menuItems } from '../data/menuData';
import styles from './Menu.module.css';

function MenuItem({ item }) {
  return (
    <div className={styles.item}>
      <span className={styles.num}>{item.num}</span>
      <div className={styles.itemContent}>
        <div className={styles.itemHeader}>
          <span className={styles.itemName}>
            {item.name}
            {item.badge && <span className={styles.badge}>{item.badge}</span>}
          </span>
          <span className={styles.price}>{item.price}</span>
        </div>
        <p className={styles.desc}>{item.desc}</p>
      </div>
    </div>
  );
}

export default function Menu() {
  const [activeTab, setActiveTab] = useState('entradas');

  return (
    <section id="menu" className={styles.section}>
      <span className="section-label">Chef Rodrigo Méndez</span>
      <h2 className="section-title">Nuestra carta</h2>
      <div className="section-divider" />

      <div className={styles.tabs}>
        {menuCategories.map((cat) => (
          <button
            key={cat.id}
            className={`${styles.tab} ${activeTab === cat.id ? styles.active : ''}`}
            onClick={() => setActiveTab(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {menuItems[activeTab].map((item) => (
          <MenuItem key={item.num} item={item} />
        ))}
      </div>
    </section>
  );
}
