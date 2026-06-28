import axios from 'axios'

const BASE = import.meta.env.VITE_API_URL || '/api'
let sessionToken = null

export const authService = {
  async login(username, password) {
    const { data } = await axios.post(`${BASE}/auth/login`, { username, password })
    sessionToken = data.token
    return data
  },

  logout() {
    sessionToken = null
  },

  isLoggedIn() {
    return sessionToken !== null
  },

  getToken() {
    return sessionToken
  },
}
