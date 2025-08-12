import {useState, useEffect} from "react"
import axios from "axios"

const useFetch = (url, options = {}) => {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const response = await axios.get(url, options)
        setData(response.data)
      } catch (err) {
        setError(err)
      }
      setLoading(false)
    }

    fetchData()
  }, [url])

  return {data, error, loading}
}

export default useFetch
