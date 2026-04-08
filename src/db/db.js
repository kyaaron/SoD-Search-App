// Where the database is set up and exported. This file talks to Supabase directly.

import dotenv from "dotenv";
import { Pool } from "pg";

// loads env variables into app
dotenv.config();                                        

// creates a connection pool with the database password
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
})

export default pool;