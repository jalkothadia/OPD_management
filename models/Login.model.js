import mongoose from 'mongoose'

const LoginSchema = new mongoose.Schema({
    userId: {
        type: Number,
        required: true,
        unique: true
    },
    username : {
        type:String,
        required:true
    },
    password : {
        type:String,
        required:true
    },
    role: {
        type:String,
        required:true
    }
},
    {collection:'login'}
)

const Login = mongoose.model('Login',LoginSchema)

export default Login