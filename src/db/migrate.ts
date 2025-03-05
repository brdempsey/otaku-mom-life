//dev tool after we generate the sql. migrate to neon to generate changes

import {db} from "./index";
import {migrate} from "drizzle-orm/neon-http/migrator";

const main = async () => {
    try {
        await migrate(db, {
                migrationsFolder: 'src/db/migrations'
        })
        console.log("Migration Completed");
    }catch(error){
        console.error("Error during migration", error);
        process.exit(1);
    }
}

main();