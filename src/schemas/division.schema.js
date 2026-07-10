import mongoose from 'mongoose';
import validator from 'validator';

const { Schema, model } = mongoose;

const divisionBlueprint = new Schema({
  title: {
    type: String,
    trim: true,
    required: [true, 'Division title is required'],
    lowercase: true,
    unique: true
  },
  overview: String,
  graphicUrl: {
    type: String,
    validate: [validator.isURL, "Valid graphic URL is required"]
  }
}, {
  timestamps: true
});

const Division = model('Division', divisionBlueprint);
export default Division;