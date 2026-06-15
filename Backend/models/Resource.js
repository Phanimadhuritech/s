const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  fileType: { type: String, default: 'pdf' }, // pdf, docx, doc, txt, png, jpg, etc.
  tags: [{ type: String }], // Array of tags for filtering
  fileUrl: { type: String, required: true }, // Cloudinary or storage URL
  cloudinaryId: { type: String, default: '' }, // ID to delete from Cloudinary if needed
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  upvotes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  downvotes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
}, { timestamps: true });

const Resource = mongoose.model('Resource', resourceSchema);
module.exports = Resource;
