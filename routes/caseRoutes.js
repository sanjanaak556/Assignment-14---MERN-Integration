const express = require("express");
const router = express.Router();
const caseController = require("../controllers/caseController");
const { protect } = require("../middleware/authMiddleware");

// Debug logs
router.use((req, res, next) => {
    console.log("Case route hit:", req.method, req.originalUrl);
    next();
});

//  Protect all routes
router.use(protect);

//  Customer’s own cases
router.get("/mycases", caseController.getMyCases);

//  CRUD routes
router.post("/", caseController.createCase);
router.get("/", caseController.getCases);
router.get("/:id", caseController.getCaseById);
router.put("/:id", caseController.updateCase);
router.delete("/:id", caseController.deleteCase);

module.exports = router;



