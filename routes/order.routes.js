const express = require("express");
const router = express.Router();
const orderController = require("../controllers/order.controller");
const upload = require("../middlewares/upload");

router.post("/", upload.single("image"), orderController.create);
router.get("/", orderController.getAll);
router.get("/:id", orderController.getById);
router.put("/:id", orderController.update);
router.delete("/:id", orderController.delete);

module.exports = router;
