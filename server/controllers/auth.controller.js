import { User } from "../models/User.model.js";
import bcrypt from "bcrypt";
import { genToken } from "../utils/token.js";

export const register = async (req, res) => {
	try {
		const { name, email, password, phone, role } = req.body;
		const user = await User.findOne({ email });
		if (user) {
			return res.status(400).json({
				success: false,
				message: "Already Registered! Login Please",
			});
		}
		const hashedPassword = await bcrypt.hash(password, 10);
		const newUser = await User.create({
			name,
			email,
			phone,
			password: hashedPassword,
			role,
		});
		const token = genToken(newUser);
		res.cookie("token", token, {
			httpOnly: true,
			sameSite: "lax",
			secure: false,
		});
		return res.status(201).json({
			success: true,
			message: "User Registered successfully",
			data: newUser,
			token,
		});
	} catch (error) {
		return res.status(500).json({
			success: false,
			message: error.message,
		});
	}
};

export const login = async (req, res) => {
	try {
		const { email, password } = req.body;
		if (!email || !password) {
			return res.status(400).json({
				success: false,
				message: "All fields are mandatory",
			});
		}
		const user = await User.findOne({ email });
		if (!user) {
			return res.status(400).json({
				success: false,
				message: "Not Registered! Please Register",
			});
		}
		const matchedPassword = await bcrypt.compare(password, user.password);
		if (!matchedPassword) {
			return res.status(400).json({
				success: false,
				message: "Invalid Credentials",
			});
		}
		const token = genToken(user);
		res.cookie("token", token, {
			httpOnly: true,
			sameSite: "lax",
			secure: false,
		});
		return res.status(200).json({
			success: true,
			message: "User Logged In Successfully",
			data: user,
			token,
		});
	} catch (error) {
		return res.status(500).json({
			success: false,
			message: error.message,
		});
	}
};

