const Collaboration = require('../models/Collaboration');

const sendRequest = async (req, res) => {
  try {
    const { professorId, reportId, message } = req.body;
    const existing = await Collaboration.findOne({
      student: req.user._id, professor: professorId,
      report: reportId || null, status: 'pending'
    });
    if (existing) return res.status(400).json({ message: 'You already have a pending request' });

    const collab = await Collaboration.create({
      student: req.user._id,
      professor: professorId,
      report: reportId || null,
      message
    });
    const populated = await collab.populate([
      { path: 'student', select: 'name email department' },
      { path: 'professor', select: 'name department' },
      { path: 'report', select: 'title' }
    ]);
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getMyRequests = async (req, res) => {
  try {
    const { status } = req.query;
    let query = {};
    if (req.user.role === 'student') query.student = req.user._id;
    else query.professor = req.user._id;
    if (status) query.status = status;

    const requests = await Collaboration.find(query)
      .populate('student', 'name email department')
      .populate('professor', 'name department')
      .populate('report', 'title')
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const respondToRequest = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['accepted', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }
    const collab = await Collaboration.findById(req.params.id);
    if (!collab) return res.status(404).json({ message: 'Request not found' });
    if (collab.professor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    collab.status = status;
    await collab.save();
    res.json(collab);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { sendRequest, getMyRequests, respondToRequest };
