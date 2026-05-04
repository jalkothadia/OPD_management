import mongoose from 'mongoose'

const TreatmentSchema = new mongoose.Schema({
    treatmentTypeId : {
        type:Number,
        required:true,
        unique:true
    },
    treatmentTypeName : {
        type:String,
        required:true
    },
    treatmentTypeShortName : {
        type:String
    },
    hospitalId : {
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
    }
},
    {
        collection : 'treatmentTypes',
        toJSON: { virtuals: true },
        toObject: { virtuals: true }
    }
)

TreatmentSchema.virtual('hospitalDetails', {
    ref: 'Hospitalmaster',
    localField: 'hospitalId',
    foreignField: 'hospitalId',
    justOne: true
});

const Treatment = mongoose.model('Treatment',TreatmentSchema)

export default Treatment