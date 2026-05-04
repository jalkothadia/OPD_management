import express from 'express'
import { getAll ,getById,insert,update,deleteById} from '../services/Receipt.service.js'
const RouterReceipt = express.Router()

RouterReceipt.get('/',async (req,res)=>{
    const data = await getAll()
    res.send(data)
})

RouterReceipt.get('/:id',async (req,res)=>{
    const data = await getById(req.params.id)
    if(data == 0){
        res.status(404).json({message:'Patient not exists'})
    }
    res.send(data)
})

RouterReceipt.post('/add',async (req,res)=>{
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
        console.error("Insert Error:", err);
        return res.status(500).json({
            error: true,
            message: err.message || "Internal Server Error"
        });
    }
})

RouterReceipt.patch('/:id',async (req,res)=>{
    const data = await update(req.params.id,req.body)
    if(data == 0){
        res.status(404).json({message:'Patient not found'})
    }
    res.send(data)
})

RouterReceipt.delete('/:id',async (req,res)=>{
    const data = await deleteById(req.params.id)

    if(data == 0){
        res.status(404).json({message:'cannot find Patient'})
    }
    res.send(data)
})

export default RouterReceipt