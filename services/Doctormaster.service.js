import mongoose from "mongoose"
import Doctormaster from "../models/Doctormaster.model.js"

async function getAll() {
    const data = await Doctormaster.find() 
    return data
}

async function getById(_id){
    const data = await Doctormaster.findById(_id)
    if(!data){
        return 0
    }
    return(data)
}

async function insert(formData){
    try{

        const newdoctor = new Doctormaster(formData)

        await newdoctor.validate()
        await newdoctor.save()

        return(newdoctor)
    }catch(err){
        throw err
    }
}

async function update(id,formData){
    try{
        const editDoctor = await Doctormaster.findByIdAndUpdate(id,formData,{new:true})
        if(!editDoctor){
            return 0
        }
        return(editDoctor)
    }catch(err){
        console.log("Edit Error : ",err)
    }
}

async function deleteById(id){
    try{
        const DeletedDoctor = await Doctormaster.findByIdAndDelete(id)

        if(!DeletedDoctor){
            return 0
        }

        return (DeletedDoctor)
    }catch(err){
        throw err
    }
}

async function getAllWithHospitalLookup() {
    const data = await Doctormaster.aggregate([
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
    const data = await Doctormaster.aggregate([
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