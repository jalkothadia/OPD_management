import patients from "../models/PatientRegistration.model.js"
import Doctormaster from "../models/Doctormaster.model.js"
import OPD from '../models/OPDEntery.model.js'
import Receipt from '../models/Receipt.model.js'

async function getPatients() {
    const data = await patients.countDocuments()
    return data
}

async function getDoctors(id){
    const data = await Doctormaster.countDocuments()
    return data
}

async function getOpd(id){
    const data = await OPD.countDocuments()
    return data
}

async function getRecentTreatments() {
    try {
        const recentTreatments = await OPD.aggregate([
            { $sort: { opdDateTime: -1 } },
            { $limit: 10 },
            {
                $lookup: {
                    from: 'patients',
                    localField: 'patientId',
                    foreignField: 'patientId',
                    as: 'patientDetail'
                }
            },
            { $unwind: '$patientDetail' },
            {
                $lookup: {
                    from: 'doctors',
                    localField: 'treatedByDoctorId',
                    foreignField: 'doctorId',
                    as: 'doctorDetail'
                }
            },
            { $unwind: '$doctorDetail' },
            {
                $project: {
                    opdId: 1,
                    opdNo: 1,
                    opdDateTime: 1,
                    patientId: 1,
                    patientName: '$patientDetail.patientName',
                    doctorName: '$doctorDetail.doctorName',
                    status: { $literal: 'Completed' }
                }
            }
        ]);
        return recentTreatments;
    } catch (err) {
        console.error("Dashboard Service Error (getRecentTreatments):", err);
        return [];
    }
}

async function getRevenue() {
    try {
        const result = await Receipt.aggregate([
            {
                $group: {
                    _id: null,
                    totalRevenue: { $sum: "$amountPaid" }
                }
            }
        ]);
        return result.length > 0 ? result[0].totalRevenue : 0;
    } catch (err) {
        console.error("Dashboard Service Error (getRevenue):", err);
        return 0;
    }
}

async function update(id){
    return `update is called  from service ${id}`
}

async function deleteById(id){
    return `delete is called  from service ${id}`
}

export { getPatients, getDoctors, getOpd, getRecentTreatments, getRevenue, update, deleteById }