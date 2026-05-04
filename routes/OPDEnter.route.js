import express from 'express'
import { getAll,getById,insert,update,deleteById } from '../services/OPDEntry.service.js'
const RouterOPDEntery = express.Router()

RouterOPDEntery.get('/',async (req,res)=>{
    const data = await getAll()
    res.send(data)
})

RouterOPDEntery.get('/:id',async (req,res)=>{
    const data = await getById(req.params.id)
    if(data == 0){
        res.status(404).json({message:'OPD Entry not exists'})
    }
    res.send(data)
})

RouterOPDEntery.post('/add',async (req,res)=>{
    try {
        const data = await insert(req.body)

        return res.status(200).json({
            error: 'false',
            message: 'new OPD added',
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

RouterOPDEntery.patch('/:id',async (req,res)=>{
    const data = await update(req.params.id,req.body)
    if(data == 0){
        res.status(404).json({message:'OPD Entry not found'})
    }
    res.send(data)
})

RouterOPDEntery.delete('/:id',async (req,res)=>{
    const data = await deleteById(req.params.id)

    if(data == 0){
        res.status(404).json({message:'cannot find OPD Entry'})
    }
    res.send(data)
})


export default RouterOPDEntery