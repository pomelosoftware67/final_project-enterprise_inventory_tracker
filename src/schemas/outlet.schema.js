import mongoose from 'mongoose';

const { Schema, model } = mongoose;
const { ObjectId } = Schema.Types;

const outletBlueprint = new Schema({
  outletName: {
    type: String,
    trim: true,
    required: [true, 'Please provide an outlet name'],
    unique: true,
    lowercase: true
  },
  overview: String,
  operationalStatus: {
    type: String,
    enum: ['Active', 'Inactive'],
    default: 'Active'
  },
  supervisor: {
    fullName: String,
    phoneNumber: String,
    accountId: ObjectId
  }
}, {
  timestamps: true
});

const Outlet = model('Outlet', outletBlueprint);
export default Outlet;