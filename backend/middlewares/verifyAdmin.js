const verifyAdmin = (req, res, next) => {
    if (!req.user || req.user.role !== "ADMIN") {
        return res.status(403).json({ msg: "Acceso denegado. Solo ADMIN puede realizar esta acción." });
    }
    next();
};

export default verifyAdmin;
