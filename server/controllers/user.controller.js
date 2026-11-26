import { User } from "../models/User.model.js";
export const getMe = async (req, res) => {
	try {
		const userId = req.userId;
		const user = await User.findById(userId);
		if (!user) {
			return res.status(404).json({
				success: false,
				message: "User not found",
			});
		}
		return res.status(200).json({
			success: true,
			message: "User fetched successfully",
			data: user,
		});
	} catch (error) {
		return res.status(500).json({
			success: false,
			message: error.message,
		});
	}
};
export const updateUser = async (req, res) => {
	try {
		const userId = req.userId;
		if (!userId) {
			return res.status(401).json({
				success: false,
				message: "User not found",
			});
		}
		const { name, email, phone } = req.body;
		const user = await User.findByIdAndUpdate(
			userId,
			{
				name,
				email,
				phone,
			},
			{
				new: true,
				runValidators: true,
			},
		);
		return res.status(200).json({
			success: true,
			message: "User updated successfully",
			data: user,
		});
	} catch (error) {
		return res.status(500).json({
			success: false,
			message: error.message,
		});
	}
};
export const updateDropLocation = async (req, res) => {
	try {
		const userId = req.userId;
		const { latitude, longitude } = req.body;
		if (!userId) {
			return res.status(401).json({
				success: false,
				message: "UserId not found",
			});
		}
		const user = await User.findById(userId);
		if (!user) {
			return res.status(404).json({
				success: false,
				message: "User not found",
			});
		}
		user.drop_location = {
			type: "Point",
			coordinates: [longitude, latitude],
		};
		await user.save();
		res.status(200).json({
			success: true,
			message: "Drop Location Updated successfully",
			data: user,
		});
	} catch (error) {
		return res.status(500).json({
			success: false,
			message: error.message,
		});
	}
};
