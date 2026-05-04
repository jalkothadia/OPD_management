import mongoose from 'mongoose'

const OPDDiagnosisTypesSchema = new mongoose.Schema({
    OpdDiagnosisTypeId : {
        type:Number,
        required:true,
        unique:true
    },
    opdId : {
        type:Number,
        required:true
    },
    diagnosisTypeId : {
        type:Number,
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
},
    {collection : 'opdDiagnosisTypes'}
)

const OpdDiagnosis = mongoose.model('OpdDiagnosis',OPDDiagnosisTypesSchema)

export default OpdDiagnosis
