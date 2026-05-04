
import Receipt from "../models/Receipt.model.js"

async function getAll() {
   const data = await Receipt.find() 
    return data
}

async function getById(id){
   const data = await Receipt.findById(id)
    return(data)
}

async function insert(formData){
     try{

        const newdoctor = new Receipt(formData)

        await newdoctor.validate()
        await newdoctor.save()

        return(newdoctor)
    }catch(err){
        throw err
    }
}

async function update(id,formData){
    try{
        const editReceipt = await Receipt.findByIdAndUpdate(id,formData,{new:true})
        if(!editReceipt){
            return 0
        }
        return(editReceipt)
    }catch(err){
        console.log("Edit Error : ",err)
    }
}

async function deleteById(id){
    try{
        const DeletedReceipt = await Receipt.findByIdAndDelete(id)

        if(!DeletedReceipt){
            return 0
        }

        return (DeletedReceipt)
    }catch(err){
        console.log("Error : ",err)
    }
}

export {getAll,getById,insert,update,deleteById}