const path = require('path');
const fs = require('fs');
const Report = require('../models/Report');

const getReports = async (req, res) => {
  try {
    const { tags, search, domain, professor, sort = 'latest', page = 1, limit = 12 } = req.query;
    let query = {};

    if (tags) {
      const tagArray = tags.split(',').map(t => t.trim().toLowerCase());
      query.tags = { $in: tagArray };
    }
    if (domain) query.domain = { $regex: domain, $options: 'i' };
    if (professor) query.professor = professor;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } }
      ];
    }

    const sortOption = sort === 'latest' ? { createdAt: -1 } : { downloads: -1 };
    const skip = (page - 1) * limit;
    const total = await Report.countDocuments(query);
    const reports = await Report.find(query)
      .populate('professor', 'name department designation')
      .sort(sortOption)
      .skip(skip)
      .limit(parseInt(limit));

    res.json({ reports, total, page: parseInt(page), pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getReportById = async (req, res) => {
  try {
    const report = await Report.findById(req.params.id)
      .populate('professor', 'name department designation bio researchAreas')
      .populate('comments.user', 'name role');
    if (!report) return res.status(404).json({ message: 'Report not found' });
    report.views += 1;
    await report.save();
    res.json(report);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createReport = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'PDF file is required' });
    const { title, description, tags, year, domain } = req.body;
    const filePath = `/uploads/reports/${req.file.filename}`;
    const report = await Report.create({
      title, description,
      filePath,
      professor: req.user._id,
      tags: tags ? tags.split(',').map(t => t.trim().toLowerCase()) : [],
      year: year ? parseInt(year) : new Date().getFullYear(),
      domain: domain || ''
    });
    const populated = await report.populate('professor', 'name department designation');
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateReport = async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);
    if (!report) return res.status(404).json({ message: 'Report not found' });
    if (report.professor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    const { title, description, tags, year, domain } = req.body;
    if (title) report.title = title;
    if (description) report.description = description;
    if (tags) report.tags = tags.split(',').map(t => t.trim().toLowerCase());
    if (year) report.year = parseInt(year);
    if (domain) report.domain = domain;
    if (req.file) {
      const oldPath = path.join(__dirname, '..', report.filePath);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      report.filePath = `/uploads/reports/${req.file.filename}`;
    }
    await report.save();
    res.json(report);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteReport = async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);
    if (!report) return res.status(404).json({ message: 'Report not found' });
    if (report.professor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    const filePath = path.join(__dirname, '..', report.filePath);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    await report.deleteOne();
    res.json({ message: 'Report deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const downloadReport = async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);
    if (!report) return res.status(404).json({ message: 'Report not found' });
    const filePath = path.join(__dirname, '..', report.filePath);
    if (!fs.existsSync(filePath)) return res.status(404).json({ message: 'File not found on server' });
    report.downloads += 1;
    await report.save();
    res.download(filePath, `${report.title}.pdf`);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const addComment = async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);
    if (!report) return res.status(404).json({ message: 'Report not found' });
    const comment = { user: req.user._id, userName: req.user.name, text: req.body.text };
    report.comments.push(comment);
    await report.save();
    res.status(201).json(report.comments[report.comments.length - 1]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteComment = async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);
    if (!report) return res.status(404).json({ message: 'Report not found' });
    const comment = report.comments.id(req.params.commentId);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });
    if (comment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this comment' });
    }
    comment.deleteOne();
    await report.save();
    res.json({ message: 'Comment deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getMyReports = async (req, res) => {
  try {
    const reports = await Report.find({ professor: req.user._id }).sort({ createdAt: -1 });
    res.json(reports);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getReports, getReportById, createReport, updateReport, deleteReport, downloadReport, addComment, deleteComment, getMyReports };
