const express = require("express");
const router = express.Router();

const userController = require("../controllers/user.controller");

// const authMiddleware = require("../middlewares/auth");

router.post("/login", userController.login);
router.post("/", userController.create);

// router.get("/", authMiddleware, userController.getAll);
// router.get("/:id", authMiddleware, userController.getById);
// router.put("/:id", authMiddleware, userController.update);
// router.delete("/:id", authMiddleware, userController.delete);

router.get("/", userController.getAll);
router.get("/:id", userController.getById);
router.put("/:id", userController.update);
router.delete("/:id", userController.delete);

module.exports = router;
