
require("dotenv").config();

const app = require("./src/app");
const connectdb = require("./src/db/db");

async function startServer() {
    try {
        await connectdb();

        app.listen(3000, () => {
            console.log("server is running on port 3000");
        });

    } catch (error) {
        console.log("Database connection failed:", error);
    }
}

startServer();
