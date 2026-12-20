const crypto = require("crypto");
const fs = require("fs");

const file = `${process.cwd()}/runtime/serverKey.pem`;

function loadServerKey() {
    try {
        const privateKey = crypto.createPrivateKey(fs.readFileSync(file))

        if (privateKey.asymmetricKeyType === "ec" && privateKey.asymmetricKeyDetails?.namedCurve === "secp384r1") {
            return { privateKey, publicKey: crypto.createPublicKey(privateKey) }
        }
    } catch (e) {}

    const pair = crypto.generateKeyPairSync("ec", { namedCurve: "secp384r1" })
    fs.mkdirSync(`${process.cwd()}/runtime`, { recursive: true });
    fs.writeFileSync(file, pair.privateKey.export({ format: "pem", type: "pkcs8" }), { mode: 0o600 });;

    return pair;
}

module.exports = loadServerKey;