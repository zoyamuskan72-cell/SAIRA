// ==========================================
// SAIRA - AUTOMATIC MONGODB IP UPDATER
// ==========================================

async function updateMongoDBIP() {

    try {

        console.log("\n===== SAIRA AUTOMATIC IP UPDATER =====");

        // STEP 1: Detect current public IP
        const ipResponse = await fetch(
            "https://api.ipify.org?format=json"
        );

        if (!ipResponse.ok) {
            throw new Error("Unable to detect public IP.");
        }

        const ipData = await ipResponse.json();
        const currentIP = ipData.ip;

        console.log("Current Public IP:", currentIP);

        // STEP 2: Read Atlas credentials
        const {
            ATLAS_CLIENT_ID,
            ATLAS_CLIENT_SECRET,
            ATLAS_PROJECT_ID
        } = process.env;

        if (
            !ATLAS_CLIENT_ID ||
            !ATLAS_CLIENT_SECRET ||
            !ATLAS_PROJECT_ID
        ) {
            throw new Error("Missing Atlas credentials in .env");
        }

        // STEP 3: Authenticate with MongoDB Atlas
        const credentials = Buffer.from(
            `${ATLAS_CLIENT_ID}:${ATLAS_CLIENT_SECRET}`
        ).toString("base64");

        const tokenResponse = await fetch(
            "https://cloud.mongodb.com/api/oauth/token",
            {
                method: "POST",
                headers: {
                    "Authorization": `Basic ${credentials}`,
                    "Content-Type": "application/x-www-form-urlencoded",
                    "Accept": "application/json"
                },
                body: "grant_type=client_credentials"
            }
        );

        const tokenData = await tokenResponse.json();

        if (!tokenResponse.ok) {
            throw new Error("Atlas authentication failed: " +
                JSON.stringify(tokenData));
        }

        const accessToken = tokenData.access_token;

        console.log("Atlas authentication successful!");

        // STEP 4: Get existing database IP entries
        const apiURL =
            `https://cloud.mongodb.com/api/atlas/v2/groups/${ATLAS_PROJECT_ID}/accessList`;

        const headers = {
            "Authorization": `Bearer ${accessToken}`,
            "Accept": "application/vnd.atlas.2025-03-12+json"
        };

        const listResponse = await fetch(
            `${apiURL}?itemsPerPage=500`,
            { headers }
        );

        const listData = await listResponse.json();

        if (!listResponse.ok) {
            throw new Error("Unable to read IP access list: " +
                JSON.stringify(listData));
        }

        const entries = listData.results || [];

        const existingIP = entries.some(entry =>
            entry.ipAddress === currentIP ||
            entry.cidrBlock === `${currentIP}/32`
        );

        // STEP 5: Add current IP if missing
        if (existingIP) {

            console.log("Current IP is already authorized!");

        } else {

            const addResponse = await fetch(apiURL, {
                method: "POST",
                headers: {
                    ...headers,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify([
                    {
                        ipAddress: currentIP,
                        comment: "SAIRA Automatic IP Updater"
                    }
                ])
            });

            const addData = await addResponse.json();

            if (!addResponse.ok) {
                throw new Error("Unable to add IP: " +
                    JSON.stringify(addData));
            }

            console.log("Current IP added successfully!");
        }

        console.log("===== IP UPDATE COMPLETED =====\n");

    } catch (error) {

        console.error("\nSAIRA IP UPDATE FAILED!");
        console.error(error.message);

        throw error;
    }
}

module.exports = updateMongoDBIP;