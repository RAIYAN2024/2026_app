import server from "./app";
import { env } from "@/config/env";
import DBConnect from "@/config/db";
DBConnect();
server.listen(env.PORT);
