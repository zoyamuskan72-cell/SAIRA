// ==========================================
// SAIRA - JWT TOKEN VERIFICATION
// ==========================================

const jwt = require("jsonwebtoken");

function verifyToken(token) {

    try {

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        return {
            valid: true,
            decoded
        };

    } catch (error) {

        return {
            valid: false,
            message: error.message
        };

    }

}

module.exports = verifyToken;