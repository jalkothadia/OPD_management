import express from 'express'
import { getAll , getById,insert,update,deleteById} from '../services/Hospitalmaster.service.js'
const RouterHospitalMaster = express.Router()

RouterHospitalMaster.get('/',async (req,res)=>{
    const data = await getAll()
    res.send(data)
})

RouterHospitalMaster.get('/:id',async (req,res)=>{
    const data = await getById(req.params.id)
    if(data == 0){
        res.status(404).json({message:'Hospital not exists'})
    }
    res.send(data)
})

RouterHospitalMaster.post('/add',async (req,res)=>{
    try {
        const data = await insert(req.body)

        return res.status(200).json({
            error: 'false',
            message: 'new Hospital added',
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

RouterHospitalMaster.patch('/:id',async (req,res)=>{
    const data = await update(req.params.id,req.body)
    if(data == 0){
        res.status(404).json({message:'Hospital not found'})
    }
    res.send(data)
})

RouterHospitalMaster.delete('/:id',async (req,res)=>{
    const data = await deleteById(req.params.id)

    if(data == 0){
        res.status(404).json({message:'cannot find hospital'})
    }
    res.send(data)
})

export default RouterHospitalMaster