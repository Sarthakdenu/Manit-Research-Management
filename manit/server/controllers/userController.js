const User = require('../models/User');
const Report = require('../models/Report');

const getProfessors = async (req, res) => {
  try {
    const { search, department } = req.query;
    let query = { role: 'professor' };
    if (department) query.department = { $regex: department, $options: 'i' };
    if (search) query.name = { $regex: search, $options: 'i' };
    const professors = await User.find(query).select('-password').sort({ name: 1 });
    res.json(professors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getProfessorById = async (req, res) => {
  try {
    const professor = await User.findById(req.params.id).select('-password');
    if (!professor || professor.role !== 'professor') {
      return res.status(404).json({ message: 'Professor not found' });
    }
    const reports = await Report.find({ professor: professor._id }).sort({ createdAt: -1 });
    res.json({ professor, reports });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { name, department, designation, bio, researchAreas } = req.body;
    const update = {
      name: name || req.user.name,
      department: department || '',
      designation: designation || '',
      bio: bio || '',
      researchAreas: researchAreas
        ? (Array.isArray(researchAreas) ? researchAreas : researchAreas.split(',').map(s => s.trim()))
        : []
    };
    const user = await User.findByIdAndUpdate(req.user._id, update, { new: true }).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const saveReport = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const reportId = req.params.reportId;
    const index = user.savedReports.indexOf(reportId);
    if (index > -1) {
      user.savedReports.splice(index, 1);
    } else {
      user.savedReports.push(reportId);
    }
    await user.save();
    res.json({ savedReports: user.savedReports });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getSavedReports = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate({
      path: 'savedReports',
      populate: { path: 'professor', select: 'name department' }
    });
    res.json(user.savedReports);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user._id;
    const role = req.user.role;

    if (role === 'professor') {
      const reports = await Report.countDocuments({ professor: userId });
      const Blog = require('../models/Blog');
      const blogs = await Blog.countDocuments({ author: userId });
      const Collab = require('../models/Collaboration');
      const pendingRequests = await Collab.countDocuments({ professor: userId, status: 'pending' });
      const totalRequests = await Collab.countDocuments({ professor: userId });
      res.json({ reports, blogs, pendingRequests, totalRequests });
    } else {
      const Blog = require('../models/Blog');
      const blogs = await Blog.countDocuments({ author: userId });
      const Collab = require('../models/Collaboration');
      const sentRequests = await Collab.countDocuments({ student: userId });
      const user = await User.findById(userId);
      res.json({ blogs, sentRequests, savedReports: user.savedReports.length });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getProfessors, getProfessorById, updateProfile, saveReport, getSavedReports, getDashboardStats };
