import User from '../models/User.js';
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken";


// Sign up User 
export const SignupUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if user already exists 
        const userExists = await User.findOne({ email });

        if (userExists) {
            return res.status(400).json({ message: "User Already Exists" })
        }

        // hash password 
        const hashpassword = await bcrypt.hash(password, 10);

        // create User 
        await User.create({
            name,
            email,
            password: hashpassword
        })

        res.json({ message: "User registered successfully" });

    } catch (error) {
        console.log(error);
        res.status(201).json({ message: "Server error", error });
    }
}


// Login User 
export const LoginUser = async (req, res) => {
    try {

        const { email, password } = req.body;
        // Check if user already exists 
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        // compare password 
        const MatchPassword = await bcrypt.compare(password, user.password)
        if (!MatchPassword) {
            return res.status(400).json({ message: "Invalid crendentials" });
        }

        // genrate Token 
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.json({
            message: "Login Successfully",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });


    } catch (error) {
        console.log(error);
        res.status(201).json({ message: "Server error", error });
    }
};

// export default SignupUser;
// export default LoginUser;
