import styles from './AboutSection.module.css'

export default function AboutSection() {
  return (
    <section className={styles.section} id="about">
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.title}>About DOLENGA</h2>
          <p className={styles.text}>
            We believe in creating clothing that transcends trends. Our pieces are designed
            with intention—combining premium materials, thoughtful construction, and timeless
            aesthetics that adapt to your lifestyle.
          </p>
          <p className={styles.text}>
            Every item is crafted to be functional, durable, and effortlessly stylish.
            From the studio to the streets, DOLENGA WEAR is built for those who value
            quality and authenticity.
          </p>
          <button className={styles.button}>Learn More</button>
        </div>

        <div className={styles.imageGrid}>
          <div className={styles.gridItem}>
            <div className={styles.placeholder}>
              <svg width="100%" height="100%" viewBox="0 0 400 300" fill="none">
                <rect width="400" height="300" fill="#e5e5e5"/>
                <text x="50%" y="50%" fill="#999" fontSize="14" textAnchor="middle" fontFamily="sans-serif">
                  Craftsmanship
                </text>
              </svg>
            </div>
          </div>
          <div className={styles.gridItem}>
            <div className={styles.placeholder}>
              <svg width="100%" height="100%" viewBox="0 0 400 300" fill="none">
                <rect width="400" height="300" fill="#d5d5d5"/>
                <text x="50%" y="50%" fill="#999" fontSize="14" textAnchor="middle" fontFamily="sans-serif">
                  Quality Materials
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
