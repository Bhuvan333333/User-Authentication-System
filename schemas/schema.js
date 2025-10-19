

import { PgSerial, pgTable,serial,varchar} from "drizzle-orm/pg-core";

export const user = pgTable("user",{
    id:serial("id").primaryKey(),
    username:varchar("username").unique().notNull(),
    email:varchar("email").unique().notNull(),
    password:varchar("password").notNull()

})
