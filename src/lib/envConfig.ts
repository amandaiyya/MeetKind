const envConfig = {
    mongodbURI: String(process.env.MONGODB_URI),
    baseUrl: String(process.env.BASE_URL),
    authSecret: String(process.env.AUTH_SECRET),
    tomtomApiKey: String(process.env.TOMTOM_API_KEY),
    gmailUser: String(process.env.GMAIL_USER),
    gmailAppPassword: String(process.env.GMAIL_APP_PASSWORD),
}

export default envConfig;