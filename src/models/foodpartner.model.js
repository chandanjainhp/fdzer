import mongoose from "mongoose";

const foodPartnerSchema = new mongoose.Schema({
  name: {
    type: String,
    require: true,
  },
  contactName: {
    type: String,
    required: true,
  },
  phone: {
    type: string,
  },
  addres: {
    type: string,
    required: true,
  },
  addres: {
    type: string,
    required: ture,
    unique: ture,
  },

  password: {
    type: string,
    required: true,
  },
});

export default foodPartnerSchema;
