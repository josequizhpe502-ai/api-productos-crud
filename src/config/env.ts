import dotenv from 'dotenv';
dotenv.config();

function getEnv(key: string, defaultValue?: string): string {
    return process.env[key] || defaultValue || '';
}

export const env = {
    PORT: parseInt(getEnv('PORT', '3000'), 10),
    NODE_ENV: getEnv('NODE_ENV', 'development'),
    DB_HOST: getEnv('DB_HOST', '127.0.0.1'),
    DB_PORT: parseInt(getEnv('DB_PORT', '3306'), 10),
    DB_NAME: getEnv('DB_NAME','productos_db'),
    DB_USER: getEnv('DB_USER', 'root'),
    DB_PASSWORD: getEnv('DB_PASSWORD', 'root')
}