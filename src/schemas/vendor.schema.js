import mongoose from 'mongoose';
import validator from 'validator';

const { Schema, model } = mongoose;
const { ObjectId } = Schema.Types;

const vendorBlueprint = new Schema({
  vendorName: {
    type: String,
    required: [true, 'Vendor designation is required'],
    trim: true,
    lowercase: true,
    minLength: [3, 'Designation must be at least 3 characters'],
    maxLength: [100, 'Designation is too lengthy']
  },
  emailAddress: {
    type: String,
    validate: [validator.isEmail, 'Valid email Address is required'],
    trim: true,
    lowercase: true,
    unique: true
  },
  labelInfo: {
    title: {
      type: String,
      trim: true,
      required: true
    },
    referenceId: {
      type: ObjectId,
      required: true,
      ref: 'Label'
    }
  },
  phoneRecords: [{
    type: String,
    required: [true, 'Phone record is mandatory'],
    validate: {
      validator: (val) => validator.isMobilePhone(val),
      message: 'Invalid phone record format'
    }
  }],
  backupPhoneRecord: {
    type: String,
    required: [true, 'Backup phone record is mandatory'],
    validate: {
      validator: (val) => validator.isMobilePhone(val),
      message: 'Invalid backup phone format'
    }
  },
  businessLicenseCode: {
    type: Number,
    required: [true, 'Business license code is required']
  },
  currentLocation: {
    type: String,
    required: [true, 'Current location is mandatory']
  },
  baseLocation: {
    type: String,
    required: [true, 'Base location is mandatory']
  },
  region: {
    type: String,
    required: true,
    lowercase: true,
    enum: {
      values: [
        'dhaka', 'rajshahi', 'chattogram', 'sylhet', 
        'khulna', 'barishal', 'rangpur', 'mymensingh'
      ],
      message: '{VALUE} is not a valid region!'
    }
  },
  graphicUrl: {
    type: String,
    validate: [validator.isURL, 'Graphic link must be valid']
  },
  identityCardUrl: {
    type: String,
    required: true,
    validate: [validator.isURL, 'ID graphic link must be valid']
  },
  currentState: {
    type: String,
    default: 'operational',
    enum: ['operational', 'halted']
  }
}, {
  timestamps: true
});

const Vendor = model('Vendor', vendorBlueprint);
export default Vendor;