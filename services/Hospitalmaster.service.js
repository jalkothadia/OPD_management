import mongoose from "mongoose"
import Hospitalmaster from "../models/Hospitalmaster.model.js"

async function getAll() {
    const data = await Hospitalmaster.find()
    return data
}

async function getById(id){
    const data = await Hospitalmaster.findById(id)
    return(data)
}

async function insert(formData){
   try{

        const newhospital = new Hospitalmaster(formData)

        await newhospital.validate()
        await newhospital.save()

        return(newhospital)
    }catch(err){
        throw err
    }
}

async function update(id,formData){
    try{
        const editHospital = await Hospitalmaster.findByIdAndUpdate(id,formData,{new:true, runValidators: true})
        if(!editHospital){
            return 0
        }
        return(editHospital)
    }catch(err){
        console.log("Edit Error : ",err)
    }
}

async function deleteById(id){
    try{
        const DeletedHospital = await Hospitalmaster.findByIdAndDelete(id)

        if(!DeletedHospital){
            return 0
        }

        return (DeletedHospital)
    }catch(err){
        console.log("Error : ",err)
    }
}

export {getAll,getById,insert,update,deleteById}