import axios from 'axios';

const exchangeApi = axios.create({
    baseURL: import.meta.env.VITE_API_URL 
});

export default exchangeApi;