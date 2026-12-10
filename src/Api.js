import axios from 'axios'

const Api = axios.create({
    baseURL: process.env.NODE_ENV === 'production'
        ? ''
        : 'http://localhost/backend/public/api',

    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json'
    }
})

Api.interceptors.request.use(config => {
    const token = sessionStorage.getItem('token')

    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config
})

export default Api