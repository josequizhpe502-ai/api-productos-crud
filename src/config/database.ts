import { Sequelize } from "sequelize";
import { env } from './env';

export const sequelize = new Sequelize({
    dialect: 'mysql',
    host: env.DB_HOST,
    port: env.DB_PORT,
    database: env.DB_NAME,
    username: env.DB_USER,
    password: env.DB_PASSWORD,
    logging: false
});

export async function connectDatabase() {
    try {
        await sequelize.authenticate();
        console.log('Conexión a MYSQL establecida');
        return true;
    } catch (error) {
        console.error('Error conectando a MySQL: ', error);
        return false;
    }
}