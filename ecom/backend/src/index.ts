import server from "./app";
import { envConfig } from "@/config/envConfig";
import { ConnectDB } from "@/config/db";
ConnectDB();
server.listen(envConfig.PORT);
