
import mongoose from "mongoose";
import { BOOKING_STATUS, BOOKING_TYPES, PAYMENT_STATUS } from "../constants/index.js";

const bookingSchema = new mongoose.Schema({

    type: {
        type: String,
        required: [true, "Booking type is required"],
        enum: BOOKING_TYPES,
    },

    customer: {
        type: mongoose.Schema.ObjectId,
        ref: "User",
        required: [true, "Customer id is required"],
        index: true,
    },

    provider: {
        type: mongoose.Schema.ObjectId,
        ref: "User",
        required: [true, "Provider id is required"],
        index: true,
    },

    property: {
        type: mongoose.Schema.ObjectId,
        ref: "Property",
    },

    vehicle: {
        type: mongoose.Schema.ObjectId,
        ref: "Vehicle",
    },

    driver: {
        type: mongoose.Schema.ObjectId,
        ref: "Driver",
    },

    serviceName: {
        type: String,
    },

    date: {
        type: String,
        required: [true, "Booking date is required"],
    },

    timeSlot: {
        type: String,
    },

    durationMonths: {
        type: Number,
        min: 1,
    },

    address: {
        type: String,
    },

    pickupAddress: {
        type: String,
    },

    dropoffAddress: {
        type: String,
    },

    notes: {
        type: String,
    },

    amount: {
        type: Number,
        required: [true, "Booking amount is required"],
        min: [0, "Booking amount cannot be negative"],
    },

    status: {
        type: String,
        enum: BOOKING_STATUS,
        default: "PENDING",
    },

    paymentStatus: {
        type: String,
        enum: PAYMENT_STATUS,
        default: "PENDING",
    },

    paidPayment: {
        type: mongoose.Schema.ObjectId,
        ref: "Payment",
    },

    moveInConfirmedBy: {
        type: [{
            type: mongoose.Schema.ObjectId,
            ref: "User",
        }],
        default: [],
    },

    slotKey: {
        type: String,
        unique: true,
        sparse: true,
    },

}, {
    timestamps: true
});

export default mongoose.model("Booking", bookingSchema);
