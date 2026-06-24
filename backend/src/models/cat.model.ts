import mongoose from "mongoose";
import { ICat } from "../types/cat.type";

const catSchema = new mongoose.Schema<ICat>(
  {
    name: {
      type: String,
      required: [true, "name is required"],
    },
    breed: {
      type: String,
      required: [true, "breed is required"],
    },
    description: {
      type: String,
      required: [true, "description is required"],
    },
    kidsFriendly: {
      type: Boolean,
      required: [true, "kidsFriendly is required"],
    },
    apartmentFriendly: {
      type: Boolean,
      required: [true, "apartmentFriendly is required"],
    },
    lifeSpan: {
      type: Number,
      default: 1,
    },
    color: {
      type: String,
      default: "",
    },
    image: { type: String },
  },
  { timestamps: true },
);

const catModel = mongoose.model("cats", catSchema);



export default  catModel