import mongoose from 'mongoose';
import validator from 'validator';

const { Schema, model } = mongoose;
const { ObjectId } = Schema.Types;

const registryBlueprint = new Schema({
  itemRef: {
    type: ObjectId,
    required: true,
    ref: 'Item'
  },
  registryName: {
    type: String,
    trim: true,
    required: [true, 'Registry name is required'],
    unique: true,
    lowercase: true
  },
  overview: {
    type: String,
    required: true
  },
  visualLinks: {
    type: String,
    required: true,
    validate: {
      validator: (val) => {
        if (!Array.isArray(val)) return false;
        let isPass = true;
        val.forEach(link => {
          if (!validator.isURL(link)) isPass = false;
        });
        return isPass;
      },
      message: 'One or more graphic URLs are invalid'
    }
  },
  measureUnit: {
    type: String,
    required: true,
    enum: {
      values: ['kilogram', 'liter', 'piece', 'sack'],
      message: 'Measurement unit {VALUE} is invalid.'
    }
  },
  cost: {
    type: Number,
    required: true,
    min: [0, 'Cost cannot be negative']
  },
  amount: {
    type: Number,
    required: true,
    min: [0, 'Amount cannot be zero']
  },
  divisionInfo: [{
    title: {
      type: String,
      required: true,
    },
    _id: ObjectId,
  }],
  labelInfo: {
    title: {
      type: String,
      required: true,
    },
    referenceId: {
      type: ObjectId,
      ref: 'Label',
      required: true
    }
  },
  availability: {
    type: String,
    required: true,
    enum: {
      values: ['available', 'depleted', 'abandoned'],
      message: 'Availability state {VALUE} is not permitted'
    }
  },
  outletInfo: {
    outletName: {
      type: String,
      trim: true,
      required: [true, 'Outlet name is required'],
      unique: true,
      lowercase: true
    },
    referenceId: {
      type: ObjectId,
      required: true,
      ref: 'Outlet'
    }
  },
  providedBy: {
    vendorName: {
      type: String,
      trim: true,
      required: [true, 'Vendor name is required'],
      unique: true,
      lowercase: true
    },
    referenceId: {
      type: ObjectId,
      ref: 'Vendor'
    }
  }
}, {
  timestamps: true
});

const Registry = model('Registry', registryBlueprint);
export default Registry;