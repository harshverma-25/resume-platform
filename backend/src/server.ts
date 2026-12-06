import dotenv from "dotenv";
dotenv.config();

import { env } from "./config/env.js";
import { app } from "./app.js";
import { Logger } from "./infrastructure/logger/logger.js";

app.listen(env.PORT, () => {
  Logger.info(`🚀 Server running on port ${env.PORT} in ${env.NODE_ENV} mode`);
});
