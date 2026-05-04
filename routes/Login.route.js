import express from 'express'
import { insert, registerUser, getUserByUsername } from '../services/Login.service.js'
import Login from '../models/Login.model.js' // Importing Login model for the list route
const RouterLogin = express.Router()

RouterLogin.get('/', async (req, res) => {
    const users = await Login.find({})
    res.send(users)
})

RouterLogin.get('/:username', async (req, res) => {
    try {
        const user = await getUserByUsername(req.params.username)
        if (user) res.send(user)
        else res.status(404).send({ error: 'User not found' })
    } catch (err) {
        res.status(500).send({ error: err.message })
    }
})

RouterLogin.post('/', async (req, res) => {
    const data = await insert(req.body)
    res.send(data)
})

RouterLogin.post('/add', async (req, res) => {
    try {
        const data = await registerUser(req.body)
        res.status(201).send(data)
    } catch (err) {
        res.status(400).send({ error: err.message })
    }
})

export default RouterLogin