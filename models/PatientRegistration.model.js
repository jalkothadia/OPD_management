import mongoose from 'mongoose'

const PatientSchema = new mongoose.Schema({
    patientId : {
        type:Number,
        unique:true,
        required:true
    },
    patientName : {
        type:String,
        required:true
    },
    patientNo : {
        type:Number,
        required:true
    },
    registrationDateTime : {
        type:Date,
        required:true
    },
    age : {
        type:Number,
    },
    bloodGroup : {
        type:String,
    },
    gender : {
        type:String,
        required:true
    },
    occupation : {
        type:String,
        },
    address : {
        type:String,
    },
    hospitalId : {
        type:Number,
        required:true
        },
    stateId : {
        type:Number,
        },
    cityId : {
        type:Number,
        },
    pinCode : {
        type:String,
        },
    mobileNo : {
        type:String,
        required:true
    },
    referredBy : {
        type:String,
        },
    description : {
        type:String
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
    },
    emergencyContactNo : {
        type:String,
        }
},
    {
        collection : 'patients',
        toJSON: { virtuals: true },
        toObject: { virtuals: true }
    }
)

PatientSchema.virtual('hospitalDetails', {
    ref: 'Hospitalmaster',
    localField: 'hospitalId',
    foreignField: 'hospitalId',
    justOne: true
});

const patients = mongoose.model('patients',PatientSchema)

export default patients