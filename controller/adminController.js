const adminService = require('../services/adminService');

const loadLogin = async (req, res) => {
    res.render('admin/login');
};

const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const admin = await adminService.authenticateAdmin(email, password);

        if (!admin) {
            return res.render('admin/login', { message: 'Invalid Credentials' });
        }

        req.session.admin = true;
        res.redirect('/admin/dashboard');
    } catch (error) {
        next(error);
    }
};

const loadDashboard = async (req, res, next) => {
    try {
        const admin = req.session.admin;
        if (!admin) return res.redirect('/admin/login');

        const search = req.query.search ? req.query.search.trim() : '';
        const users = await adminService.getUsers(search);

        res.render('admin/dashboard', { users, search });
    } catch (error) {
        next(error);
    }
};

const editUser = async (req, res, next) => {
    try {
        const { email, password, id } = req.body;
        await adminService.updateUser(id, email, password);
        res.redirect('/admin/dashboard');
    } catch (error) {
        next(error);
    }
};

const deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        await adminService.deleteUser(id);
        res.redirect('/admin/dashboard');
    } catch (error) {
        next(error);
    }
};

const addUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        await adminService.createUser(email, password);
        res.redirect('/admin/dashboard');
    } catch (error) {
        next(error);
    }
};

const logout = async (req, res) => {
    req.session.admin = null;
    res.redirect('/admin/login');
};

module.exports = {
    loadLogin,
    login,
    loadDashboard,
    editUser,
    deleteUser,
    addUser,
    logout
};