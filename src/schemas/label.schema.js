import mongoose from 'mongoose';
import validator from 'validator';

const { Schema, model } = mongoose;
const { ObjectId } = Schema.Types;

const labelBlueprint = new Schema({
  title: {
    type: String,
    trim: true,
    maxLength: 100,
    required: [true, 'Label title is required'],
    unique: true,
    lowercase: true
  },
  details: String,
  supportEmail: {
    type: String,
    validate: [validator.isEmail, 'Must be a valid email format']
  },
  domain: {
    type: String,
    validate: [validator.isURL, 'Must be a valid URL format']
  },
  headquarters: String,
  catalog: [
    {
      type: ObjectId,
      ref: 'Item'
    }
  ],
  distributors: [
    {
      distributorName: String,
      phone: String,
      referenceId: {
        type: ObjectId,
        ref: 'Vendor'
      }
    }
  ],
  currentState: {
    type: String,
    enum: ['operational', 'halted'],
    default: 'operational'
  }
}, {
  timestamps: true
});

const Label = model('Label', labelBlueprint);
export default Label;