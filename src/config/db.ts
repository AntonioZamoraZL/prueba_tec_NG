import { Sequelize } from "sequelize-typescript";
import dotenv from "dotenv";
dotenv.config();
console.log("DB Config:", {
  name: process.env.DB_NAME,
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  dialect: process.env.DB_DIALECT,
});
const db = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: process.env.DB_DIALECT as any,
        logging: false,
        models: [__dirname + '/../models/**/*.ts']
    }
);
export default db