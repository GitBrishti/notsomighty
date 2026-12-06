
import { useEffect, useState } from 'react'
import {
  getProducts,
  getCategories,
} from '../services/catalogApi.js'

export function useCatalog() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    let timedOut = false
    let disposed = false

    const timeout = setTimeout(() => {
      timedOut = true
      controller.abort()
    }, 30000)

    async function loadCatalog() {
      setLoading(true)
      setError(null)

      try {
        const [productData, categoryData] =
          await Promise.all([
            getProducts({
              signal: controller.signal,
            }),
            getCategories(controller.signal),
          ])

        const validProducts =
          Array.isArray(productData) &&
          productData.every(
            p =>
              p &&
              ['id', 'name', 'category', 'type']
                .every(key => typeof p[key] === 'string') &&
              Array.isArray(p.images)
          )

        const validCategories =
          Array.isArray(categoryData) &&
          categoryData.every(
            c =>
              c &&
              ['id', 'name', 'subtitle', 'tone', 'symbol']
                .every(key => typeof c[key] === 'string')
          )

        if (!validProducts || !validCategories) {
          throw new Error('Invalid catalogue response')
        }

        if (!disposed && !controller.signal.aborted) {
          setProducts(productData)
          setCategories(categoryData)
        }

      } catch (err) {
        if (!disposed) {
          setError(
            timedOut
              ? 'Catalogue request timed out'
              : err.message || 'Catalogue unavailable'
          )
        }

      } finally {
        clearTimeout(timeout)

        if (!disposed) {
          setLoading(false)
        }
      }
    }

    loadCatalog()

    return () => {
      disposed = true
      clearTimeout(timeout)
      controller.abort()
    }

  }, [refreshKey])

  function refresh() {
    setLoading(true)
    setError(null)
    setRefreshKey(current => current + 1)
  }

  return {
    products,
    categories,
    loading,
    error,
    refresh,
  }
}
