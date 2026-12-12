const adminModel = require('../model/adminModel');
const userModel = require('../model/userModel');
const bcrypt = require('bcrypt');

class AdminService {
    async authenticateAdmin(email, password) {
        const admin = await adminModel.findOne({ email });
        if (!admin) return null;

        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) return null;

        return admin;
    }

    async getUsers(search = '') {
        const query = search
            ? { email: { $regex: search, $options: 'i' } }
            : {};
        return await userModel.find(query);
    }

    async updateUser(id, email, password) {
        const updateData = { email };

        if (password && password.trim() !== '') {
            updateData.password = await bcrypt.hash(password, 10);
        }

        return await userModel.findOneAndUpdate(
            { _id: id },
            { $set: updateData }
        );
    }

    async deleteUser(id) {
        return await userModel.findOneAndDelete({ _id: id });
    }

    async createUser(email, password) {
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new userModel({
            email,
            password: hashedPassword
        });
        return await newUser.save();
    }
}

module.exports = new AdminService();