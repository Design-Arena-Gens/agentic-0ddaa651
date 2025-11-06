import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>DOLENGA WEAR</h1>
          <p className={styles.subtitle}>A brand of timeless, minimalist streetwear</p>
          <button className={styles.cta}>Explore Collection</button>
        </div>

        <div className={styles.imageContainer}>
          <div className={styles.imagePlaceholder}>
            <svg width="200" height="300" viewBox="0 0 200 300" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="200" height="300" fill="#c4c4c4"/>
              <path d="M100 120C110 120 120 110 120 100C120 90 110 80 100 80C90 80 80 90 80 100C80 110 90 120 100 120Z" fill="#a0a0a0"/>
              <path d="M70 160C70 140 80 130 100 130C120 130 130 140 130 160V220H70V160Z" fill="#a0a0a0"/>
              <path d="M70 220H85V280H70V220Z" fill="#a0a0a0"/>
              <path d="M115 220H130V280H115V220Z" fill="#a0a0a0"/>
            </svg>
            <div className={styles.modelLabel}>Model wearing gray hoodie & sweatpants</div>
          </div>
        </div>
      </div>
    </section>
  )
}
