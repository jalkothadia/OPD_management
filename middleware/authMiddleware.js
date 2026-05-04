const authorize = (allowedRoles) => {
    return (req, res, next) => {
        const userRole = req.headers['x-user-role']; // Simple implementation using headers for now

        if (!userRole) {
            return res.status(401).json({ message: 'Unauthorized: No role provided' });
        }

        if (allowedRoles.includes(userRole)) {
            next();
        } else {
            res.status(403).json({ message: 'Forbidden: Insufficient permissions' });
        }
    };
};

export default authorize;
