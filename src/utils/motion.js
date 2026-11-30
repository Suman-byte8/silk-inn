/** Shared animation language: slow, soft deceleration and modest distances. */
export const EASE = [0.22, 1, 0.36, 1]

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE } },
}

export const viewportOnce = { once: true, amount: 0.2, margin: '0px 0px -8% 0px' }
