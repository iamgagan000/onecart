import User from '../model/usermodal.js';
import validator from 'validator';
import bcrypt from 'bcryptjs';
import { gentoken } from '../config/token.js';
import { GoogleAuthProvider } from "firebase/auth";
export const registration = async (req, res) => {
    console.log("Registration request received:", req.body);

    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        if (!validator.isEmail(email)) {
            return res.status(400).json({ message: "Enter a valid email" });
        }

        if (password.length < 8) {
            return res.status(400).json({ message: "Password must be at least 8 characters long" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        });

        const token = await gentoken(user._id);

        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        return res.status(201).json({ user });

    } catch (error) {
        console.error("Error in registration:", error);
        return res.status(500).json({ message: `Registration Error: ${error.message}` });
    }
};
export const login = async (req, res) => {
    console.log("response received:", req.body);
    try {
        const { email, password } = req.body;

        
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password" });
        }

        const token = await gentoken(user._id);

        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.status(200).json({ user });

    } catch (error) {
        console.error("Error in login:", error);
        return res.status(500).json({ message: `Login Error: ${error.message}` });
    }
};

export const logout = async (req, res) => {

    try {
        res.clearCookie("token");
        return res.status(200).json({ message: "Logout successful" });

    } catch (error) {
        console.error("Error in logout:", error);
        return res.status(500).json({ message: `Logout Error: ${error.message}` });

    }
}

export const googleLogin = async (req, res) => {

    try {
        let { name, email } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            user = await User.create({
                name,email

            },)
        }
        
        const token = await gentoken(user._id);
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.status(200).json({ user });


    }
    catch (error) {
        console.error("Error in google loging :", error);
        return res.status(500).json({ message: ` google loging Error: ${error.message}` });



    }
}

export const googleSignup = async (req, res) => {

    try {
        let { name, email } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            user = await User.create({
                name, email

            },)
        }

        const token = await gentoken(user._id);
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.status(200).json({ user });


    }
    catch (error) {
        console.error("Error in google loging :", error);
        return res.status(500).json({ message: ` google loging Error: ${error.message}` });



    }
}
export const googleAuthProvider = new GoogleAuthProvider();
