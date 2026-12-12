const userSchema = require("../model/userModel.js")
const bcrypt = require('bcrypt')
const saltround = 10 


const registerUser = async (req, res) => {
    try{

        const {email, password} = req.body

        const user = await userSchema.findOne({email})
        if(user) return res.render("user/register", {message: "User already exists!"})

        const hashedPassword = await bcrypt.hash(password, saltround)

        const newUser = new userSchema({
            email,
            password: hashedPassword
        })

        await newUser.save()

        res.render('user/login', {message: "User created successfully!"})

    }catch(error){
        res.render('user/register', {message: 'Something went wrong..'})
    }
}

const logout = (req, res) => {
    req.session.user = null
    res.redirect('/user/login')
}


const login = async (req, res) => {

    try{
        
        const {email, password} = req.body
    
        const user = await userSchema.findOne({email})
    
        if(!user) return res.render('user/login', {message: 'User does not exist'})

        const isMatch = await bcrypt.compare(password, user.password)

        if(!isMatch) return res.render('user/login', {message: "Incorrect Password"})
        
        req.session.user = user.email;
        return res.redirect('/user/home');

    }catch(error){
        res.render('user/login', {message: 'Something went wrong..'})
    }

}

const loadRegister = (req, res) => {
    res.render('user/register')
}

const loadLogin = (req, res) => {
    res.render('user/login')
}

const loadHome = (req, res) => {
    const email = req.session.user; // e.g., "shahid@gmail.com"
    const rawName = email.split('@')[0]; // "shahid"
    const username = rawName.charAt(0).toUpperCase() + rawName.slice(1); // "Shahid"

    res.render('user/userHome', { username });
};

module.exports = {
    registerUser,
    loadRegister,
    loadLogin,
    login,
    loadHome,
    logout
}