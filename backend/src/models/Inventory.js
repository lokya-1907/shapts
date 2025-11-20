import mongoose from 'mongoose';

const inventorySchema = new mongoose.Schema(
  {
    itemName: { type: String, required: true },
    category: String,
    quantity: { type: Number, default: 0 },
    threshold: { type: Number, default: 10 },
    supplier: String
  },
  { timestamps: true }
);

export const Inventory = mongoose.model('Inventory', inventorySchema);

export default Inventory;

