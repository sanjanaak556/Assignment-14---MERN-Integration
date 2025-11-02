const Customer = require("../models/customerModel");

//  CREATE customer
exports.createCustomer = async (req, res) => {
  try {
    const data = { ...req.body, createdBy: req.user._id };

    // prevent duplicate email
    const existing = await Customer.findOne({ email: data.email });
    if (existing) {
      return res.status(400).json({ message: "Customer with this email already exists" });
    }

    const customer = await Customer.create(data);
    res.status(201).json(customer);
  } catch (err) {
    console.error("Create customer error:", err.message);
    res.status(500).json({ message: err.message });
  }
};

//  GET all customers
exports.getCustomers = async (req, res) => {
  try {
    // Customers see only their own data
    if (req.user.usertype === "customer") {
      const customers = await Customer.find({ createdBy: req.user._id });
      return res.json(customers);
    }

    // Admin/employee see all
    const customers = await Customer.find().populate("createdBy", "firstname lastname email");
    res.json(customers);
  } catch (err) {
    console.error("Get customers error:", err.message);
    res.status(500).json({ message: err.message });
  }
};

//  GET single customer by ID
exports.getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ message: "Customer not found" });

    // Access control
    if (req.user.usertype === "customer" && !customer.createdBy.equals(req.user._id)) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.json(customer);
  } catch (err) {
    console.error("Get customer by ID error:", err.message);
    res.status(500).json({ message: err.message });
  }
};

//  UPDATE customer
exports.updateCustomer = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ message: "Customer not found" });

    // Access control
    if (req.user.usertype === "customer" && !customer.createdBy.equals(req.user._id)) {
      return res.status(403).json({ message: "Access denied" });
    }

    const updated = await Customer.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // return updated doc
      runValidators: true, // validate fields
    });

    res.json(updated);
  } catch (err) {
    console.error("Update customer error:", err.message);
    res.status(500).json({ message: err.message });
  }
};

//  DELETE customer
exports.deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ message: "Customer not found" });

    if (req.user.usertype === "customer" && !customer.createdBy.equals(req.user._id)) {
      return res.status(403).json({ message: "Access denied" });
    }

    await Customer.findByIdAndDelete(req.params.id);
    res.json({ message: "Customer deleted successfully" });
  } catch (err) {
    console.error("Delete customer error:", err.message);
    res.status(500).json({ message: err.message });
  }
};




