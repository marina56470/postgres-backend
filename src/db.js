import pg, { Result } from 'pg'
import {DB_Database, DB_Host, DB_Password, DB_Port, DB_User} from './config.js'

export const pool = new pg.Pool({
    user: DB_User,
    host: DB_Host,
    password: DB_Password,
    database: DB_Database,
    port: DB_Port,
})

