import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <h2 className={styles.title}>DISCOVER OUR PRODUCTS</h2>
        <p className={styles.description}>
          Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus 
          scelerisque. Dolor integer scelerisque nibh amet mi ut elementum dolor.
        </p>
      </div>
    </section>
  );
}