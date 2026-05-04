import express from 'express'
import {getPatients,getDoctors,getOpd,getRecentTreatments,getRevenue,deleteById} from '../services/Dashboard.service.js'
const RouterDashboard = express.Router()

RouterDashboard.get('/patients',async (req,res)=>{
    const data = await getPatients()
    res.json({ count: data })
})

RouterDashboard.get('/doctors',async (req,res)=>{
    const data = await getDoctors()
    res.json({ count: data })
})

RouterDashboard.get('/opd',async (req,res)=>{
    const data = await getOpd()
    res.json({ count: data })
})

RouterDashboard.get('/revenue',async (req,res)=>{
    const data = await getRevenue()
    res.json({ total: data })
})

RouterDashboard.get('/recent-treatments', async (req, res) => {
    const data = await getRecentTreatments();
    res.json(data);
})

RouterDashboard.patch('/:id',async (req,res)=>{
    const data = await update(req.params.id)
    res.send(data)
})

RouterDashboard.delete('/:id',async (req,res)=>{
    const data = await deleteById(req.params.id)
    res.send(data)
})

export default RouterDashboard