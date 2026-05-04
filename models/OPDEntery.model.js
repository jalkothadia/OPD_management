import mongoose from 'mongoose'

const OPDSchema = new mongoose.Schema({
    opdId : {
        type:Number,
        required:true,
        unique:true
    },
    opdNo : {
        type:String,
        },
    opdDateTime : {
        type:Date,
        required:true
    },
    patientId : {
        type:Number,
        required:true
    },
    isFollowUpCase : {
        type:Boolean,
        required:true
    },
    treatedByDoctorId : {
        type:Number,
        required:true
    },
    registrationFee : {
        type:Number,
        required:true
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
    oldOpdNo : {
        type:Number,
        },
},
    {collection : 'opd'}
)

const OPD = mongoose.model('OPD',OPDSchema)

export default OPD