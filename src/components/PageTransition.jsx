import { motion } from 'framer-motion'
import { EASE } from '../utils/motion'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

/** Wraps each page: soft cross-fade between routes plus per-page meta tags. */
export default function PageTransition({ children, title, description, image }) {
  useDocumentMeta({ title, description, image })
  return (
    <motion.main
      id="main"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.7, ease: EASE } }}
      exit={{ opacity: 0, transition: { duration: 0.4, ease: EASE } }}
    >
      {children}
    </motion.main>
  )
}
