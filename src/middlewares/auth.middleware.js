import foodPartnerModel from "../models/foodpartner.model";
import userModel from "../models/user.model";
import jwt from "jsonwebtoken";

export async function authFoodPartnerMiddleware(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Please login first",
    });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRT);

    const fooodPartner = await foodPartnerModel.findById(decoded.id);

    req.fooodPartner = fooodPartner;

    next();
  } catch (err) {
    return res.status(401).json({
      message: "Invalid token",
    });
  }
}

export async function authUserMiddleware(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "please login first",
    });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRT);

    const user = await userModel.findByid(decoded.id);
    req.uer = user;

    next();
  } catch (err) {
    return res.status(401).json({
      message: "invalid token",
    });
  }
}
