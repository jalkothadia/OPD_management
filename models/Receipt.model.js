import mongoose from 'mongoose'

const ReportSchema = new mongoose.Schema({
    receiptId: {
        type:Number,
        required:true,
        unique:true
    },
    receiptNo: {
        type:String,
    },
    receiptDate: {
        type:Date,
        required:true
    },
    opdId : {
        type:Number,
        required:true
    },
    amountPaid : {
        type:Number,
        required:true
    },
    description : {
        type:String,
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
    paymentModel : {
        type:String,
        required:true
    },
    referenceNo : {
        type:String
    },
    referenceDate : {
        type:Date
    },
    cancellationDateTime : {
        type:Date
    },
    cancellationByUserId : {
        type:Number
    },
    cancellationRemarks : {
        type:String
    }
},
    {collection : 'receipts'}
)

const Receipt = mongoose.model('Receipt',ReportSchema);

export default Receipt