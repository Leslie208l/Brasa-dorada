import { galleryItems } from '../data/menuData';
import styles from './Gallery.module.css';

export default function Gallery() {
  return (
    <div id="galeria" className={styles.section}>
      <div className={styles.header}>
        <span className="section-label">Ambiente y sabores</span>
        <h2 className={`section-title ${styles.title}`}>Nuestra galería</h2>
        <div className="section-divider" />
      </div>
      <div className={styles.grid}>
        {galleryItems.map((item, i) => (
          <div
            key={i}
            className={`${styles.cell} ${styles[item.cls]} ${item.large ? styles.large : ''}`}
          >
            {item.image ? (
              <img src={item.image} alt={item.alt} className={styles.image} />
            ) : (
              <span style={{ fontSize: item.large ? '4rem' : '2.5rem' }}>{item.emoji}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
