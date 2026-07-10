import mongoose from 'mongoose';

const { Schema, model } = mongoose;
const { ObjectId } = Schema.Types;

const itemBlueprint = new Schema({
  itemName: {
    type: String,
    required: [true, 'Item name must be provided'],
    trim: true,
    lowercase: true,
    unique: [true, 'Item name already exists'],
    minLength: [3, 'Must be at least 3 characters long'],
    maxLength: [20]
  },
  itemDetails: {
    type: String,
    required: true,
  },
  measureUnit: {
    type: String,
    required: true,
    enum: {
      values: ['kilogram', 'liter', 'piece', 'sack'],
      message: 'Measurement unit {VALUE} is invalid. Choose kilogram/liter/piece/sack'
    }
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
  vendorRef: {
    type: ObjectId,
    ref: 'Vendor'
  },
  divisionInfo: [{
    title: String,
    _id: ObjectId,
  }],
  labelInfo: {
    title: {
      type: String,
      required: true
    },
    referenceId: {
      type: ObjectId,
      ref: 'Label',
      required: true
    }
  }
});

const Item = model('Item', itemBlueprint);
export default Item;