const mongoose = require("mongoose");

const caseSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Case title is required"],
            trim: true,
        },
        description: {
            type: String,
            trim: true,
        },
        status: {
            type: String,
            enum: ["open", "in-progress", "closed"],
            default: "open",
        },
        // Linked customer (must be a user with usertype='customer')
        customer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
        // Employee/Admin assigned to handle the case
        assignedTo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
        // Person who created this case (can be admin, employee, or customer)
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Case", caseSchema);


