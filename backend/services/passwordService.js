
const bcrypt = require("bcrypt");

const SALT_ROUNDS = Number(process.env.BCRYPT_SALT_ROUNDS || 12);

const hashPassword = async (plainPassword) => {
    if (typeof plainPassword !== "string" || !plainPassword) {
        throw new Error("A valid password is required.");
    }

    // bcrypt has a 72-byte input limit.
    if (Buffer.byteLength(plainPassword, "utf8") > 72) {
        throw new Error("Password exceeds bcrypt's 72-byte limit.");
    }

    return bcrypt.hash(plainPassword, SALT_ROUNDS);
};

const comparePassword = async (plainPassword, storedHash) => {
    if (
        typeof plainPassword !== "string" ||
        typeof storedHash !== "string" ||
        !plainPassword ||
        Buffer.byteLength(plainPassword, "utf8") > 72
    ) {
        return false;
    }

    return bcrypt.compare(plainPassword, storedHash);
};

module.exports = {
    hashPassword,
    comparePassword
};
