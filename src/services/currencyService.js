import exchangeApi from "./exchangeApi";

const APP_ID = import.meta.env.VITE_APP_ID;

if (!APP_ID) {
    throw new Error('VITE_APP_ID is not defined. Configure it in .env or .env.local');
}

export const getRates = async () => {
    const response = await exchangeApi.get('/latest.json', {
        params: {
            app_id: APP_ID,
        },
    });
    return response.data;
};