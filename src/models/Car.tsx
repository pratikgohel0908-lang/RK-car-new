import mongoose from 'mongoose';

const carSchema = new mongoose.Schema({
  make: { type: String, required: true, trim: true },
  model: { type: String, required: true, trim: true },
  year: { type: Number, required: true },
  type: {
    type: String,
    required: true,
    enum: ['Sedan', 'SUV', 'Coupe', 'Convertible', 'Hatchback', 'Truck', 'Van']
  },
  pricePerDay: { type: Number, required: true, min: 0 },
  seats: { type: Number, required: true, min: 1, max: 12 },
  transmission: { type: String, required: true, enum: ['Automatic', 'Manual'] },
  fuelType: {
    type: String,
    required: true,
    enum: ['Gasoline', 'Diesel', 'Electric', 'Hybrid']
  },
  features: { type: [String], default: [] },
  imageUrl: {
    type: String,
    required: true,
    match: [/^https?:\/\/.+\..+$/, 'Provide a valid image URL']
  },
  available: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.models.Car || mongoose.model('Car', carSchema);
