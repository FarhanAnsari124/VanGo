import { User } from "../models/User.model.js";
import { Van } from "../models/Van.model.js";

export const addVan = async (req, res) => {
	try {
		const driverId = req.userId;
		if (!driverId) {
			return res.status(404).json({
				success: false,
				message: "Driver Id not found",
			});
		}
		const driver = await User.findById(driverId);
		if (!driver) {
			return res.status(401).json({
				success: false,
				message: "Driver not found",
			});
		}
		if (driver.role !== "Driver") {
			return res.status(403).json({
				success: false,
				message: "Normal User can not add a Van",
			});
		}
		const { registrationNumber } = req.body;
		const van = await Van.create({
			driver: driverId,
			registrationNumber,
		});
		return res.status(201).json({
			success: true,
			message: "Van addedd successfully",
			data: van,
		});
	} catch (error) {
		return res.status(500).json({
			success: false,
			message: error.message,
		});
	}
};

export const addLocationPoint = async (req, res) => {
	try {
		const { vanId } = req.params;
		const { price, latitude, longitude } = req.body;
		if (!vanId) {
			return res.status(404).json({
				success: false,
				message: "Van Id not found",
			});
		}
		const van = await Van.findById(vanId);
		if (!van) {
			return res.status(401).json({
				success: false,
				message: "Van not found",
			});
		}
		if (van.driver.toString() !== req.userId) {
			return res.status(403).json({
				success: false,
				message: "You are not authorized to update this van",
			});
		}
		const newLocationPoint = {
			price,
			location: {
				type: "Point",
				coordinates: [longitude, latitude],
			},
		};
		van.locationPoints.push(newLocationPoint);
		await van.save();
		return res.status(201).json({
			success: true,
			message: "Location point added successfully",
			data: van,
		});
	} catch (error) {
		return res.status(500).json({
			success: false,
			message: error.message,
		});
	}
};

export const updateStartLocation = async (req, res) => {
	try {
		const { longitude, latitude } = req.body;
		if (longitude == null || latitude == null) {
			return res.status(404).json({
				success: false,
				message: "Longitude/Latitude not found",
			});
		}
		const { vanId } = req.params;
		if (!vanId) {
			return res.status(404).json({
				success: false,
				message: "Van Id not found",
			});
		}
		const van = await Van.findById(vanId);
		if (!van) {
			return res.status(401).json({
				success: false,
				message: "Van not found",
			});
		}
		if (van.driver?.toString() !== req.userId) {
			return res.status(403).json({
				success: false,
				message: "You are not authorized to update this van",
			});
		}
		van.start_location = {
			type: "Point",
			coordinates: [longitude, latitude],
		};
		await van.save();
		res.status(200).json({
			success: true,
			message: "Start Location Updated successfully",
			data: van,
		});
	} catch (error) {
		return res.status(500).json({
			success: false,
			message: error.message,
		});
	}
};

export const findNearByVans = async (req, res) => {
	try {
		const userId = req.userId;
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
		const [longitude, latitude] = user.location?.coordinates || [];
		const vans = await Van.aggregate([
			{
				$geoNear: {
					near: {
						type: "Point",
						coordinates: [longitude, latitude],
					},
					key: "locationPoints.location",
					distanceField: "distance",
					maxDistance: 2000,
					spherical: true,
				},
			},
			{
				$lookup: {
					from: "users",
					localField: "driver",
					foreignField: "_id",
					as: "owner",
				},
			},
			{
				$unwind: "$owner",
			},
			{
				$project: {
					registrationNumber: 1,
					locationPoints: 1,
					distance: 1,
					owner: {
						name: "$owner.name",
						phone: "$owner.phone",
					},
				},
			},
		]);
		res.status(200).json({
			success: true,
			message: "Vans fetched successfully",
			data: vans,
		});
	} catch (error) {
		return res.status(500).json({
			success: false,
			message: error.message,
		});
	}
};
