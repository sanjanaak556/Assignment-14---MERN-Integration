const CaseModel = require("../models/caseModel");

//  Create a new case
exports.createCase = async (req, res) => {
  try {
    const { title, description, status, customer } = req.body;

    const newCaseData = {
      title,
      description,
      status: status || "open",
      createdBy: req.user._id,
    };

    //  Customer creating their own case
    if (req.user.usertype === "customer") {
      newCaseData.customer = req.user._id;
    }
    //  Admin or Employee creating a case — can assign to any customer 
    else if (req.user.usertype === "admin" || req.user.usertype === "employee") {
      if (customer) {
        newCaseData.customer = customer;
      }
    }

    const newCase = await CaseModel.create(newCaseData);
    res.status(201).json(newCase);
  } catch (err) {
    console.error("❌ Create Case Error:", err.message);
    res
      .status(500)
      .json({ message: "Failed to create case", error: err.message });
  }
};

//  Get all cases (Admin or Employee can see all)
exports.getCases = async (req, res) => {
  try {
    let query = {};

    // Customers only see their own cases
    if (req.user.usertype === "customer") {
      query = { customer: req.user._id };
    }

    const cases = await CaseModel.find(query)
      .populate("customer", "firstname lastname email")
      .populate("assignedTo", "firstname lastname email")
      .populate("createdBy", "firstname lastname email");

    res.json(cases);
  } catch (err) {
    console.error("❌ Get Cases Error:", err.message);
    res
      .status(500)
      .json({ message: "Failed to fetch cases", error: err.message });
  }
};

//  Get ONLY the logged-in customer's cases
exports.getMyCases = async (req, res) => {
  try {
    if (req.user.usertype !== "customer") {
      return res
        .status(403)
        .json({ message: "Only customers can access their own cases." });
    }

    const myCases = await CaseModel.find({ customer: req.user._id })
      .populate("customer", "firstname lastname email")
      .populate("assignedTo", "firstname lastname email")
      .populate("createdBy", "firstname lastname email");

    res.json(myCases);
  } catch (err) {
    console.error("❌ Get My Cases Error:", err.message);
    res
      .status(500)
      .json({ message: "Failed to fetch my cases", error: err.message });
  }
};

//  Get case by ID
exports.getCaseById = async (req, res) => {
  try {
    const foundCase = await CaseModel.findById(req.params.id)
      .populate("customer", "firstname lastname email")
      .populate("assignedTo", "firstname lastname email")
      .populate("createdBy", "firstname lastname email");

    if (!foundCase) {
      return res.status(404).json({ message: "Case not found" });
    }

    // Restrict customers to view only their own cases
    if (
      req.user.usertype === "customer" &&
      foundCase.customer?._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.json(foundCase);
  } catch (err) {
    console.error("❌ Get Case By ID Error:", err.message);
    res
      .status(500)
      .json({ message: "Failed to fetch case", error: err.message });
  }
};

//  Update case
exports.updateCase = async (req, res) => {
  try {
    const foundCase = await CaseModel.findById(req.params.id);

    if (!foundCase) {
      return res.status(404).json({ message: "Case not found" });
    }

    // Customers can only update their own cases
    if (
      req.user.usertype === "customer" &&
      foundCase.customer?.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Access denied" });
    }

    Object.assign(foundCase, req.body);
    await foundCase.save();

    res.json(foundCase);
  } catch (err) {
    console.error("❌ Update Case Error:", err.message);
    res
      .status(500)
      .json({ message: "Failed to update case", error: err.message });
  }
};

//  Delete case
exports.deleteCase = async (req, res) => {
  try {
    const foundCase = await CaseModel.findById(req.params.id);

    if (!foundCase) {
      return res.status(404).json({ message: "Case not found" });
    }

    // Only admin or employee can delete a case
    if (req.user.usertype === "customer") {
      return res
        .status(403)
        .json({ message: "Customers cannot delete cases" });
    }

    await foundCase.deleteOne();
    res.json({ message: "Case deleted successfully" });
  } catch (err) {
    console.error("❌ Delete Case Error:", err.message);
    res
      .status(500)
      .json({ message: "Failed to delete case", error: err.message });
  }
};



