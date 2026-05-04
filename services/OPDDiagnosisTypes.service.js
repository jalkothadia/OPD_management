import mongoose from "mongoose"
import OpdDiagnosis from "../models/OPDDiagnosisTypes.model.js"

async function getAll() {
    const data = await OpdDiagnosis.find() 
    return data
}

async function getById(id){
    const data = await OpdDiagnosis.findById(id)
    return(data)
}

async function insert(formData){
    try{

        const opd = new OpdDiagnosis(formData)

        await opd.validate()
        await opd.save()

        return(opd)
    }catch(err){
        console.log("Insert err" , err)
    }
}

async function update(id,formData){
    try{
        const editOPD = await OpdDiagnosis.findByIdAndUpdate(id,formData,{new:true})
        if(!editOPD){
            return 0
        }
        return(editOPD)
    }catch(err){
        console.log("Edit Error : ",err)
    }
}

async function deleteById(id){
    try{
        const DeletedOPD = await OpdDiagnosis.findByIdAndDelete(id)

        if(!DeletedOPD){
            return 0
        }

        return (DeletedOPD)
    }catch(err){
        console.log("Error : ",err)
    }
}

export {getAll,getById,insert,update,deleteById}