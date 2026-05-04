import mongoose from 'mongoose'

const DocConsultantSchema = new mongoose.Schema({
    doctorId : {
        type:Number,
        required:true
    },
    doctorName : {
        type:String,
        required:true
    },
    staffId : {
        type:Number
    },
    studentId : {
        type:Number
    },
    hospitalId : {
        type:Number,
        required:true
    },
    description : {
        type:String,
        required:true
    },
    userId : {
        type:Number,
        required:true
    },
    created : {
        type:Date,
        required:true
    },
    modified : {
        type:Date,
        required:true
    }
},
    {collection:'doctors'})



const Doctorconsultant = mongoose.model('Doctor',DocConsultantSchema)

export default Doctorconsultant