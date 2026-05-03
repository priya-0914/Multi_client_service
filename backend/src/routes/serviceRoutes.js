const express = require("express");
const {
  createService,
  getAllServices,
  getServiceById,
  updateService,
  deleteService,
} = require("../controllers/serviceController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getAllServices);
router.get("/:id", getServiceById);
router.post("/", protect, authorizeRoles("provider"), createService);
router.put("/:id", protect, authorizeRoles("provider"), updateService);
router.delete("/:id", protect, authorizeRoles("provider"), deleteService);

module.exports = router;