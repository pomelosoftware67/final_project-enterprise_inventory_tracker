import mongoose from 'mongoose';
import validator from 'validator';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';

const { Schema, model } = mongoose;

const accountBlueprint = new Schema({
  emailAddress: {
    type: String,
    validate: [validator.isEmail, 'Must submit a valid email'],
    trim: true,
    lowercase: true,
    unique: true,
    required: [true, 'Email field cannot be empty']
  },
  secretKey: {
    type: String,
    required: [true, 'Secret key is mandatory'],
    validate: {
      validator: (val) => validator.isStrongPassword(val, {
        minLength: 6,
        minLowercase: 3,
        minNumber: 1,
        minUppercase: 1,
        minSymbols: 1
      }),
      message: 'The chosen secret key is not robust enough.'
    }
  },
  verifySecret: {
    type: String,
    required: [true, 'Verification of secret key is required'],
    validate: {
      validator: function (val) {
        return val === this.secretKey;
      },
      message: "Secret keys do not match!"
    }
  },
  accessLevel: {
    type: String,
    enum: ['purchaser', 'outlet-supervisor', 'sys-admin'],
    default: 'purchaser'
  },
  givenName: {
    type: String,
    required: [true, 'Given name is required'],
    trim: true,
    minLength: [3, 'Given name must be at least 3 chars'],
    maxLength: [100, 'Given name is too long']
  },
  familyName: {
    type: String,
    required: [true, 'Family name is required'],
    trim: true,
    minLength: [3, 'Family name must be at least 3 chars'],
    maxLength: [100, 'Family name is too long']
  },
  dialNumber: {
    type: String,
    validate: [validator.isMobilePhone, 'Dial number is invalid']
  },
  deliveryLocation: String,
  profilePicUrl: {
    type: String,
    validate: [validator.isURL, 'Profile pic link is invalid']
  },
  accountState: {
    type: String,
    default: 'dormant',
    enum: ['active', 'dormant', 'restricted']
  },
  verificationCode: String,
  verificationCodeExpiry: Date,
  secretModifiedAt: Date,
  secretRecoveryCode: String,
  secretRecoveryExpiry: Date
}, {
  timestamps: true
});

// Middleware for hashing secretKey
accountBlueprint.pre('save', function (next) {
  if (!this.isModified('secretKey')) {
    return next();
  }
  const rawSecret = this.secretKey;
  const hashedSecret = bcrypt.hashSync(rawSecret);
  
  this.secretKey = hashedSecret;
  this.verifySecret = undefined; 
  next();
});

// Instance method to check secret
accountBlueprint.methods.validateSecretKey = function (enteredSecret, storedHash) {
  return bcrypt.compareSync(enteredSecret, storedHash);
};

// Instance method for verification code
accountBlueprint.methods.createVerificationCode = function () {
  const generatedToken = crypto.randomBytes(32).toString('hex');
  this.verificationCode = generatedToken;

  const expiryDate = new Date();
  expiryDate.setDate(expiryDate.getDate() + 1);
  this.verificationCodeExpiry = expiryDate;

  return generatedToken;
};

const Account = model('Account', accountBlueprint);
export default Account;