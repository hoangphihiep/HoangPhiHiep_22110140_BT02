import bcrypt from 'bcryptjs';
import User from '../models/user.js';

const saltRounds = 10;

let createNewUser = async (data) => {
    try {
        const password = data.password || '123456';
        const hashed = await bcrypt.hash(password, saltRounds);
        const user = new User({
            email: data.email,
            password: hashed,
            firstName: data.firstName,
            lastName: data.lastName,
            address: data.address,
            phoneNumber: data.phoneNumber,
            gender: data.gender === '1' ? true : false,
            roleId: data.roleId,
        });
        await user.save();
        return 'OK create a new user successful';
    } catch (e) {
        throw e;
    }
};

let hashUserPassword = async (password) => {
    try {
        const hashed = await bcrypt.hash(password, saltRounds);
        return hashed;
    } catch (e) {
        throw e;
    }
};

let getAllUser = async () => {
    try {
        const users = await User.find({}).lean();
        return users;
    } catch (e) {
        throw e;
    }
};

let getUserInfoById = async (userId) => {
    try {
        const user = await User.findById(userId).lean();
        return user || null;
    } catch (e) {
        throw e;
    }
};

let updateUser = async (data) => {
    try {
        const update = {
            firstName: data.firstName,
            lastName: data.lastName,
            address: data.address,
        };
        await User.findByIdAndUpdate(data.id, update, { new: true });
        const allusers = await User.find({}).lean();
        return allusers;
    } catch (e) {
        throw e;
    }
};

let deleteUserById = async (userId) => {
    try {
        await User.findByIdAndDelete(userId);
        return;
    } catch (e) {
        throw e;
    }
};

export default {
    createNewUser,
    getAllUser,
    getUserInfoById,
    updateUser,
    deleteUserById,
};