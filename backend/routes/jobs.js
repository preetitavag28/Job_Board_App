const express = require('express');
const router = express.Router();
const Job = require('../models/Job');

// GET /api/jobs?q=developer&location=remote
router.get('/', async (req, res) => {
  const { q, location, page = 1, limit = 10 } = req.query;
  const filter = {};
  if (location) filter.location = new RegExp(location, 'i');
  try {
    if (q) {
      const jobs = await Job.find({ $text: { $search: q }, ...filter })
        .skip((page-1)*limit).limit(Number(limit));
      return res.json(jobs);
    }
    const jobs = await Job.find(filter).skip((page-1)*limit).limit(Number(limit));
    res.json(jobs);
  } catch (err) { res.status(500).json({ err: err.message }); }
});

module.exports = router;