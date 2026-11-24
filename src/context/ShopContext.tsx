import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { products, type Product } from '../data/content'
import { useToast } from './ToastContext'

type ShopContextValue = {
  bagCount: number
  wishlist: string[]
  quickView: Product | null
  toggleWishlist: (product: Product) => void
  addToBag: (product: Product, finish?: string) => void
  openQuickView: (id: string) => void
  closeQuickView: () => void
}

const ShopContext = createContext<ShopContextValue | null>(null)

/** Frontend-only shop state. Nothing is persisted or sent anywhere. */
export function ShopProvider({ children }: { children: ReactNode }) {
  const { notify } = useToast()
  const [bagCount, setBagCount] = useState(0)
  const [wishlist, setWishlist] = useState<string[]>([])
  const [quickViewId, setQuickViewId] = useState<string | null>(null)

  const toggleWishlist = useCallback(
    (product: Product) => {
      const exists = wishlist.includes(product.id)
      setWishlist(exists ? wishlist.filter((id) => id !== product.id) : [...wishlist, product.id])
      notify(
        exists
          ? `${product.name} removed from your wishlist.`
          : `${product.name} saved to your wishlist.`,
      )
    },
    [notify, wishlist],
  )

  const addToBag = useCallback(
    (product: Product, finish?: string) => {
      setBagCount((count) => count + 1)
      notify(`${product.name}${finish ? ` in ${finish}` : ''} added to your bag. (Demonstration only — no checkout.)`)
    },
    [notify],
  )

  const openQuickView = useCallback((id: string) => setQuickViewId(id), [])
  const closeQuickView = useCallback(() => setQuickViewId(null), [])

  const quickView = useMemo(
    () => products.find((product) => product.id === quickViewId) ?? null,
    [quickViewId],
  )

  const value = useMemo(
    () => ({ bagCount, wishlist, quickView, toggleWishlist, addToBag, openQuickView, closeQuickView }),
    [bagCount, wishlist, quickView, toggleWishlist, addToBag, openQuickView, closeQuickView],
  )

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

export function useShop() {
  const context = useContext(ShopContext)
  if (!context) throw new Error('useShop must be used within ShopProvider')
  return context
}
