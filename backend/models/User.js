// ==========================================
// SAIRA - USER MODEL
// ==========================================

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// User Schema
const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true,
        minlength: 6
    }

}, {
    timestamps: true
});


// PASSWORD HASHING
userSchema.pre("save", async function () {

    // Hash only when password is new or modified
    if (!this.isModified("password")) {
        return;
    }

    this.password = await bcrypt.hash(
        this.password,
        10
    );
});


// PASSWORD COMPARISON
userSchema.methods.comparePassword = async function (enteredPassword) {

    return await bcrypt.compare(
        enteredPassword,
        this.password
    );
};


// CREATE USER MODEL
const User = mongoose.model("User", userSchema);

module.exports = User;