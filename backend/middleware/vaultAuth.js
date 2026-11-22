
const jwt = require("jsonwebtoken");

function vaultAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Vault is locked. Please unlock it first.",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.purpose !== "vault-access") {
      return res.status(403).json({
        message: "Invalid vault access token.",
      });
    }

    req.vaultSession = decoded;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Vault session expired or invalid. Please unlock again.",
    });
  }
}

module.exports = vaultAuth;
