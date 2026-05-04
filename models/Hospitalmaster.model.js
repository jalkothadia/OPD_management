import mongoose from 'mongoose'

const HospitalMasterSchema = new mongoose.Schema({
    hospitalId : {
        type:Number,
        require:true,
        unique:true
    },

    hospitalName : {
        type:String,
        required:true
    },

    defaultPaymentModelId : {
        type:Number,
    },

    registrationCharge : {
        type:Number
    },

    registrationValidityMonths : {
        type:Number
    },

    openingDate : {
        type:Date,
        required:true
    },

    openingPatientNo : {
        type:Number,
        required:true
    },

    openingOPDNo : {
        type:Number,
        required:true
    },

    openingReceiptNo : {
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

    address : {
        type:String
    },

    branch : {
        type:String
    },

    isRateEnableInReceipt : {
        type:Boolean
    },

    isRegistrationFeeEnableInOPD : {
        type:Boolean
    }
    
},
    {
        collection : 'hospitals',
        toJSON: { virtuals: true },
        toObject: { virtuals: true }
    }
)

HospitalMasterSchema.virtual('patients', {
    ref: 'patients',
    localField: 'hospitalId',
    foreignField: 'hospitalId'
});

HospitalMasterSchema.virtual('doctors', {
    ref: 'Doctormaster',
    localField: 'hospitalId',
    foreignField: 'hospitalId'
});

HospitalMasterSchema.virtual('treatmentTypes', {
    ref: 'Treatment',
    localField: 'hospitalId',
    foreignField: 'hospitalId'
});

const Hospitalmaster = mongoose.model('Hospitalmaster',HospitalMasterSchema)

export default Hospitalmaster