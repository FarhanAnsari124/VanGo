import jwt from "jsonwebtoken";

export const genToken = (user) => {
	const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
		expiresIn: "7d",
	});
	return token;
};
