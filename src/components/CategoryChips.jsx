import { useCallback, useEffect, useRef, useState } from 'react'
import styles from './CategoryChips.module.css'

// Barra de categorías: una sola fila deslizable (scroll táctil en mobile,
// flechas de navegación en desktop). No conoce la lógica del filtro: solo
// avisa qué categoría se eligió vía onSelect.
export default function CategoryChips({
  categories,
  selectedCategoryId,
  onSelect,
}) {
  const scrollerRef = useRef(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(true)

  // Lee la posición del scroll y actualiza qué flechas quedan activas.
  // Sin overflow (todo entra), ambas quedan "en el borde" -> flechas inactivas.
  const updateArrows = useCallback(() => {
    const el = scrollerRef.current
    if (!el) return
    const maxScroll = el.scrollWidth - el.clientWidth
    setAtStart(el.scrollLeft <= 0)
    setAtEnd(el.scrollLeft >= maxScroll - 1)
  }, [])

  useEffect(() => {
    updateArrows()
    window.addEventListener('resize', updateArrows)
    return () => window.removeEventListener('resize', updateArrows)
  }, [updateArrows, categories])

  function scrollByPage(direction) {
    const el = scrollerRef.current
    if (!el) return
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <div className={styles.bar}>
      <button
        type="button"
        className={styles.arrow}
        onClick={() => scrollByPage(-1)}
        disabled={atStart}
        aria-label="Categorías anteriores"
      >
        ‹
      </button>

      <div
        className={styles.scroller}
        ref={scrollerRef}
        onScroll={updateArrows}
      >
        <button
          type="button"
          className={`${styles.chip} ${
            selectedCategoryId === null ? styles.chipActive : ''
          }`}
          onClick={() => onSelect(null)}
        >
          Todos
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            className={`${styles.chip} ${
              selectedCategoryId === category.id ? styles.chipActive : ''
            }`}
            onClick={() => onSelect(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>

      <button
        type="button"
        className={styles.arrow}
        onClick={() => scrollByPage(1)}
        disabled={atEnd}
        aria-label="Más categorías"
      >
        ›
      </button>
    </div>
  )
}
