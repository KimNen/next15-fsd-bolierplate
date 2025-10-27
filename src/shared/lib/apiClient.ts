import axios from 'axios'

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000',
  withCredentials: true
})

apiClient.interceptors.response.use(
  (res) => res,
  (err) => Promise.reject(err)
)
