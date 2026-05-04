import jwt from 'jsonwebtoken'

const generateToken = (payload) => {
    return jwt.sign(payload,'shhhhhhhh', {
        expiresIn:'30d'
    })
}

export default generateToken