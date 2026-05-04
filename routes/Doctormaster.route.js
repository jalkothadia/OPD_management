import express from 'express'
import { getAll,getById,insert,update,deleteById } from '../services/Doctormaster.service.js'
const RouterDoctorMaster = express.Router()

RouterDoctorMaster.get('/',async (req,res)=>{
    const data = await getAll()
    res.send(data)
})

RouterDoctorMaster.get('/:id',async (req,res)=>{
    const data = await getById(req.params.id)
    if(data == 0){
        res.status(404).json({message:'Doctor not exists'})
    }
    res.send(data)
})

RouterDoctorMaster.post('/add',async (req,res)=>{
    try {
        const data = await insert(req.body)

        return res.status(200).json({
            error: 'false',
            message: 'new doctor added',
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

RouterDoctorMaster.patch('/:id',async (req,res)=>{
    const data = await update(req.params.id,req.body)
    if(data == 0){
        res.status(404).json({message:'Doctor not found'})
    }
    res.send(data)
})

RouterDoctorMaster.delete('/:id',async (req,res)=>{
    try{
        const data = await deleteById(req.params.id)

        return res.status(204).json({
            error:'false',
            message:'document deleted',
        })

    }
    catch(err){
        if(err.code){
            return res.status(404).json({
                error:true,
                message:'cannot find Doctor with given id'
            })
        }
    }

    if(data == 0){
        res.status(404).json({message:'cannot find doctor'})
    }
    res.send(data)
})

export default RouterDoctorMaster