export const ENV = {
    API_URL: process.env.API_URL || 'http://localhost:3000',
    COOKIE_DOMAIN: process.env.COOKIE_DOMAIN || 'http://localhost:3000',
    NODE_ENV: process.env.NODE_ENV || 'development',
}

if (!ENV.API_URL) {
    throw new Error("не задана переменная")
}