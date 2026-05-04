import mongoose from 'mongoose'

const DiagoSchema = new mongoose.Schema({

    diagnosisTypeId: {
        type:Number,
        required:true
    },
    diagnosisTypeName: {
        type:String,
        required:true
    },
    diagnosisTypeShortName: {
        type:String,
    },
    isActive: {
        type:Boolean,
        required:true
    },
    hospitalId: {
        type:Number,
        required:true
    },
    description: {
        type:String
    },
    userId: {
        type:Number,
        required:true
    },
    created: {
        type:Date,
        required:true
    },
    modified: {
        type:Date,
        required:true
    },
},
    {
        collection:'diagnosisTypes',
        toJSON: { virtuals: true },
        toObject: { virtuals: true }
    }
)

DiagoSchema.virtual('hospitalDetails', {
    ref: 'Hospitalmaster',
    localField: 'hospitalId',
    foreignField: 'hospitalId',
    justOne: true
});

const Diagnosis = mongoose.model('Diagnosis',DiagoSchema)

export default Diagnosis