import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import { registercompany, getCompany, getCompanyById, updateCompany } from "../controllers/company.controller.js";

const router = express.Router();

router.post("/register", isAuthenticated, registercompany);
router.get("/get", isAuthenticated, getCompany);
router.get("/get/:id", isAuthenticated, getCompanyById);
router.put("/update/:id", isAuthenticated, updateCompany);

export default router;
