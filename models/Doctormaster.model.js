import mongoose from 'mongoose'

const DocmasterSchema = new mongoose.Schema({
    doctorId : {
        type:Number,
        required:true,
        unique:true
    },
    doctorName : {
        type:String,
        required:true
    },
    staffId : {
        type:Number,
        },
    studentId : {
        type:Number,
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
        collection:'doctors',
        toJSON: { virtuals: true },
        toObject: { virtuals: true }
    }
)

DocmasterSchema.virtual('hospitalDetails', {
    ref: 'Hospitalmaster',
    localField: 'hospitalId',
    foreignField: 'hospitalId',
    justOne: true
});


const Doctormaster = mongoose.model('Doctormaster',DocmasterSchema)


export default Doctormaster