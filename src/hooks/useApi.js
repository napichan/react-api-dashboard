// src/hooks/useApi.js
// Custom Hook untuk mengambil data dari API dengan loading & error handling
import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'

export function useApi(url, immediate = true) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(immediate)
  const [error, setError] = useState(null)

  const fetchData = useCallback(async (fetchUrl = url) => {
    setLoading(true)
    setError(null)
    try {
      const response = await axios.get(fetchUrl)
      setData(response.data)
    } catch (err) {
      setError(err.message || 'Gagal mengambil data')
    } finally {
      setLoading(false)
    }
  }, [url])

  useEffect(() => {
    if (immediate && url) fetchData()
  }, [url, immediate, fetchData])

  return { data, loading, error, refetch: fetchData }
}
