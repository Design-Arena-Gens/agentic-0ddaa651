import styles from './FeaturedProducts.module.css'

const products = [
  {
    id: 1,
    name: 'Essential Hoodie',
    price: '$85',
    color: 'Gray',
  },
  {
    id: 2,
    name: 'Classic Sweatpants',
    price: '$65',
    color: 'Black',
  },
  {
    id: 3,
    name: 'Oversized Tee',
    price: '$45',
    color: 'White',
  },
  {
    id: 4,
    name: 'Cargo Pants',
    price: '$95',
    color: 'Olive',
  },
]

export default function FeaturedProducts() {
  return (
    <section className={styles.section} id="catalog">
      <div className={styles.container}>
        <h2 className={styles.title}>Featured Collection</h2>
        <p className={styles.description}>
          Timeless essentials crafted for everyday wear
        </p>

        <div className={styles.grid}>
          {products.map((product) => (
            <div key={product.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <div className={styles.image}>
                  <svg width="100%" height="100%" viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="300" height="400" fill="#e5e5e5"/>
                    <rect x="100" y="150" width="100" height="120" rx="4" fill="#c4c4c4"/>
                    <text x="150" y="220" fill="#999" fontSize="14" textAnchor="middle" fontFamily="sans-serif">
                      {product.name}
                    </text>
                  </svg>
                </div>
              </div>
              <div className={styles.info}>
                <h3 className={styles.productName}>{product.name}</h3>
                <p className={styles.productColor}>{product.color}</p>
                <p className={styles.productPrice}>{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
