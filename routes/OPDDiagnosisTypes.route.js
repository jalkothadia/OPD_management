import express from 'express'
import { getAll,getById,insert,update,deleteById } from '../services/OPDDiagnosisTypes.service.js'
const OPDDiagnosisTypes = express.Router()

OPDDiagnosisTypes.get('/',async (req,res)=>{
    const data = await getAll()
    res.send(data)
})

OPDDiagnosisTypes.get('/:id',async (req,res)=>{
    const data = await getById(req.params.id)
    if(data == 0){
        res.status(404).json({message:'OPD Entry not exists'})
    }
    res.send(data)
})

OPDDiagnosisTypes.post('/add',async (req,res)=>{
     try {
        const data = await insert(req.body)

        return res.status(200).json({
            error: 'false',
            message: 'new doctorconsultant added',
            data
        })
    }
    catch(err){

        if(err.code === 11000){
            
            return res.status(422).json({
                error : true,
                message:"Primary key already exists"
            })
        }
    }
})

OPDDiagnosisTypes.patch('/:id',async (req,res)=>{
    const data = await update(req.params.id,req.body)
    if(data == 0){
        res.status(404).json({message:'OPD Entry not found'})
    }
    res.send(data)
})

OPDDiagnosisTypes.delete('/:id',async (req,res)=>{
    const data = await deleteById(req.params.id)

    if(data == 0){
        res.status(404).json({message:'cannot find OPD Entry'})
    }
    res.send(data)
})


export default OPDDiagnosisTypes