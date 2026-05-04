import mongoose from "mongoose"
import Treatment from '../models/Treatment.model.js'

// import { GetAll,GetById,Insert,Update,Delete } from "../models/Treatment.model.js"

async function getAll() {
   const data = await Treatment.find()
    return data
}

async function getById(id){
    const data = await Treatment.findById(id)
    return(data)
}

async function insert(formData){
   try{

        const newtreatment = new Treatment(formData)

        await newtreatment.validate()
        await newtreatment.save()

        return(newtreatment)
    }catch(err){
        throw err
    }
}

async function update(id ,formData){
    try{
        const editTreatment = await Treatment.findByIdAndUpdate(id,formData,{new:true})
        if(!editTreatment){
            return 0
        }
        return(editTreatment)
    }catch(err){
        console.log("Edit Error : ",err)
    }
}

async function deleteById(id){
    try{
        const DeletedTreatment = await Treatment.findByIdAndDelete(id)

        if(!DeletedTreatment){
            return 0
        }

        return (DeletedTreatment)
    }catch(err){
        console.log("Error : ",err)
    }
}

async function getAllWithHospitalLookup() {
    const data = await Treatment.aggregate([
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
    const data = await Treatment.aggregate([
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