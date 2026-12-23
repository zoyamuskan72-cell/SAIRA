// ==========================================
// SAIRA - MONGODB DATABASE CONNECTION
// ==========================================

const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const mongoose = require("mongoose");
const updateMongoDBIP = require("../ipUpdater");

async function connectDB() {

    try {

        // STEP 1: Update MongoDB IP access list
        await updateMongoDBIP();

        // STEP 2: Connect to MongoDB
        await mongoose.connect(process.env.MONGO_URI);

        console.log("\n================================");
        console.log("SAIRA MONGODB CONNECTION");
        console.log("MongoDB Connected Successfully!");
        console.log("Database: sairaDB");
        console.log("================================\n");
// ==========================================
// PERIODIC AUTOMATIC IP CHECKER
// ==========================================

console.log("SAIRA Periodic IP Checker Started!");
console.log("Checking public IP every 10 minutes.");

// Check public IP every 10 minutes
setInterval(async () => {

    console.log("\nChecking for public IP changes...");

    try {

        await updateMongoDBIP();

        console.log("Periodic IP check completed successfully!");

    } catch (error) {

        console.error("Periodic IP check failed!");
        console.error(error.message);

    }

}, 10 * 60 * 1000);
    } catch (error) {

        console.log("MongoDB Connection Failed!");
        console.log(error.message);

        process.exit(1);
    }
}

module.exports = connectDB;