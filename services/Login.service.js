import mongoose from "mongoose"
import Login from "../models/Login.model.js"


async function insert(formData) {
    const { username, password, role } = formData;
    const user = await Login.findOne({ username, password, role });
    return user;
}

async function registerUser(formData) {
    const { userId,username, password, role } = formData;
    const newUser = new Login({ userId,username, password, role });
    await newUser.save();
    return newUser;
}

async function getUserByUsername(username) {
    return await Login.findOne({ username });
}

export { insert, registerUser, getUserByUsername }