const Resource = require('../models/Resource');
const cloudinary = require('../config/cloudinary');

// @desc    Upload a new resource
// @route   POST /api/resources
exports.uploadResource = async (req, res) => {
  try {
    const { title, description, fileType, fileUrl } = req.body;
    let tags = req.body.tags || [];

    // Normalize tags - handle both array and string cases
    if (typeof tags === 'string') {
      tags = [tags];
    } else if (!Array.isArray(tags)) {
      tags = [];
    }

    // Validate required fields
    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Title is required' });
    }

    // Either file upload or external URL must be provided
    if (!req.file && !fileUrl) {
      return res.status(400).json({ message: 'Either upload a file or provide a file URL' });
    }

    let finalFileUrl = '';
    let cloudinaryId = '';

    if (req.file) {
      // File was uploaded
      // If using Cloudinary, path is the URL; if using local storage, construct the URL
      if (req.file.path && req.file.path.includes('res.cloudinary.com')) {
        // Cloudinary storage
        finalFileUrl = req.file.path;
        cloudinaryId = req.file.filename;
      } else {
        // Local storage - construct accessible URL
        finalFileUrl = `/uploads/${req.file.filename}`;
        cloudinaryId = req.file.filename;
      }
    } else {
      // External URL provided
      finalFileUrl = fileUrl.trim();
    }

    // Prepare resource data
    const resourceData = {
      title: title.trim(),
      description: description ? description.trim() : '',
      fileType: fileType || 'pdf',
      tags: tags.filter(t => t && t.trim()).map(t => t.trim()),
      uploadedBy: req.user._id,
      fileUrl: finalFileUrl,
      cloudinaryId: cloudinaryId
    };

    const resource = await Resource.create(resourceData);

    res.status(201).json(resource);
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get all resources (with search/filter)
// @route   GET /api/resources
exports.getResources = async (req, res) => {
  try {
    const filters = {};

    // Search by title or description
    if (req.query.keyword) {
      filters.$or = [
        { title: { $regex: req.query.keyword, $options: 'i' } },
        { description: { $regex: req.query.keyword, $options: 'i' } }
      ];
    }

    // Filter by fileType
    if (req.query.fileType) {
      filters.fileType = req.query.fileType;
    }

    // Filter by tags
    if (req.query.tag) {
      filters.tags = req.query.tag;
    }

    const resources = await Resource.find(filters)
      .populate('uploadedBy', 'name email')
      .sort({ createdAt: -1 });

    res.json(resources);
  } catch (error) {
    console.error('Get resources error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get single resource by ID
// @route   GET /api/resources/:id
exports.getResourceById = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id).populate('uploadedBy', 'name email');
    if (resource) {
      res.json(resource);
    } else {
      res.status(404).json({ message: 'Resource not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete a resource
// @route   DELETE /api/resources/:id
exports.deleteResource = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    // Ensure user owns the resource or is teacher/admin
    if (resource.uploadedBy.toString() !== req.user._id.toString() && req.user.role !== 'teacher') {
      return res.status(401).json({ message: 'Not authorized to delete this resource' });
    }

    // Delete from Cloudinary
    await cloudinary.uploader.destroy(resource.cloudinaryId);

    await resource.deleteOne();
    res.json({ message: 'Resource removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
