
import mongoose from "mongoose";
import { FACILITIES, PROPERTY_STATUS, PROPERTY_TYPES, SHARING, STAY_TYPES } from "../constants/index.js";

const propertySchema = new mongoose.Schema({
    owner: {
        type: mongoose.Schema.ObjectId,
        ref: "User",
        required: [true, "Property owner id is required"],
    },

    title: {
        type: String,
        required: [true, "Property title is required"],
        minLength: 3,
        maxLength: 100,
        trim: true,
    },

    type: {
        type: String,
        required: [true, "Property type is required"],
        enum: PROPERTY_TYPES,
    },

    city: {
        type: String,
        required: [true, "Property city is required"],
        trim: true,
    },

    area: {
        type: String,
        required: [true, "Property area is required"],
        trim: true,
    },

    address: {
        type: String,
    },

    lat: {
        type: Number,
    },

    lng: {
        type: Number,
    },

    rent: {
        type: Number,
        required: [true, "Property rent is required"],
        min: [1, "Property rent must be greater than 0"],
    },

    stayType: {
        type: String,
        enum: STAY_TYPES,
        default: "LONG_TERM",
    },

    minStayMonths: {
        type: Number,
        min: 1,
        default: 1,
    },

    sharing: {
        type: String,
        enum: SHARING,
        default: "ENTIRE",
    },

    facilities: {
        type: [String],
        enum: FACILITIES,
        default: [],
    },

    description: {
        type: String,
    },

    imageUrls: {
        type: [String],
        default: [],
    },

    status: {
        type: String,
        enum: PROPERTY_STATUS,
        default: "DRAFT",
    },

    watchers: {
        type: [{
            type: mongoose.Schema.ObjectId,
            ref: "User",
        }],
        select: false,
        default: [],
    },

}, {
    timestamps: true
});

propertySchema.index({ status: 1, city: 1, type: 1, rent: 1 });

export default mongoose.model("Property", propertySchema);
