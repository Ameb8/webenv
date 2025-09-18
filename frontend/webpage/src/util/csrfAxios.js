import axios from 'axios';
import Cookies from 'js-cookie';

const csrfAxios = axios.create({
    baseURL: import.meta.env.VITE_SERVER_URL,
    withCredentials: true,
});

csrfAxios.interceptors.request.use(config => {
    const token = Cookies.get('csrftoken');
    if (token) {
        config.headers['X-CSRFToken'] = token;
    }
    return config;
});

export default csrfAxios;