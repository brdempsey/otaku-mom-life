import {drizzle} from "drizzle-orm/neon-http";
import {neon} from "@neondatabase/serverless";
import {config} from "dotenv";

config({path: ".env"});

//! means that value is an environment variable
const sql = neon(process.env.DATABASE_URL!);



const db = drizzle(sql);


export {db};