import mongoose from "mongoose"
import patients from '../models/PatientRegistration.model.js'
// import { GetAll,GetById,Insert,Delete,Update } from "../models/PatientRegistration.model.js"

async function getAll() {
    const data = await patients.find() 
    return data
}

async function getById(id){
    const data = await patients.findById(id)
    return(data)
}

async function insert(formData){
    try{

        const newpatient = new patients(formData)

        await newpatient.validate()
        await newpatient.save()

        return(newpatient)
    }catch(err){
        throw err
    }
}

async function update(id, formData){
    try{
        const editPatient = await patients.findByIdAndUpdate(id,formData,{new:true})
        if(!editPatient){
            return 0
        }
        return(editPatient)
    }catch(err){
        console.log("Edit Error : ",err)
    }
}

async function deleteById(id){
    try{
        const DeletedPatient = await patients.findByIdAndDelete(id)

        if(!DeletedPatient){
            return 0
        }

        return (DeletedPatient)
    }catch(err){
        console.log("Error : ",err)
    }
}

async function getAllWithHospitalLookup() {
    const data = await patients.aggregate([
        {
            $lookup: {
                from: "hospitals",
                localField: "hospitalId",
                foreignField: "hospitalId",
                as: "hospitalDetails"
            }
        },
        {
            $unwind: {
                path: "$hospitalDetails",
                preserveNullAndEmptyArrays: true
            }
        }
    ]);
    return data;
}

async function getByIdWithHospitalLookup(id) {
    const data = await patients.aggregate([
        {
            $match: { _id: new mongoose.Types.ObjectId(id) }
        },
        {
            $lookup: {
                from: "hospitals",
                localField: "hospitalId",
                foreignField: "hospitalId",
                as: "hospitalDetails"
            }
        },
        {
            $unwind: {
                path: "$hospitalDetails",
                preserveNullAndEmptyArrays: true
            }
        }
    ]);
    return data[0];
}

export {getAll,getById,insert,update,deleteById, getAllWithHospitalLookup, getByIdWithHospitalLookup}