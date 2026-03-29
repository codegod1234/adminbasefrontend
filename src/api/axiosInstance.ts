import axios from 'axios'

const api = axios.create({
  baseURL: '/api',   // 通过 vite proxy 转发到后端
  timeout: 10000,
})

export { default } from '../stores/authStore';