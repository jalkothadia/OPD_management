import mongoose from 'mongoose'

const SubtreatmentSchema = new mongoose.Schema({
    subTreatmentTypeId : {
        type:Number,
        required:true,
        unique:true
    },
    subTreatmentTypeName : {
        type:String,
        required:true
    },
    treatmentTypeId : {
        type:Number,
        required:true
    },
    rate : {
        type:Number,
        required:true
    },
    isActive : {
        type:Boolean,
        required:true
    },
    description : {
        type:String
    },
    userId  : {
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
    accountId : {
        type:Number
    }
},
    {collection : 'subTreatmentTypes'}
)

const Subtreatment = mongoose.model('Subtreatment',SubtreatmentSchema)

export default Subtreatment