import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);


// Any logged-in user
router.get("/test-protected", protect, (req, res) => {
    res.json({
        message: "You are authorized!",
        user: req.user
    });
});


// Only admin can access
router.get(
    "/test-admin",
    protect,
    authorize("admin"),
    (req, res) => {
        res.json({
            message: "Welcome Admin!"
        });
    }
);

export default router;