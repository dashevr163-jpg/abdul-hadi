const router = require('express').Router();
const Project = require('../models/Project');
const requireAuth = require('../middleware/auth');

// Only allow these fields to be written (prevents mass-assignment)
const pick = (b = {}) => {
  const out = {};
  ['title', 'description', 'status', 'tools', 'link', 'order'].forEach(k => {
    if (b[k] !== undefined) out[k] = b[k];
  });
  return out;
};

// Public
router.get('/', async (req, res, next) => {
  try {
    res.json(await Project.find().sort({ order: 1, createdAt: 1 }));
  } catch (err) { next(err); }
});

// Admin only
router.post('/', requireAuth, async (req, res, next) => {
  try {
    res.status(201).json(await Project.create(pick(req.body)));
  } catch (err) { next(err); }
});

router.put('/:id', requireAuth, async (req, res, next) => {
  try {
    const doc = await Project.findByIdAndUpdate(req.params.id, pick(req.body), { new: true, runValidators: true });
    if (!doc) return res.status(404).json({ error: 'Project not found' });
    res.json(doc);
  } catch (err) { next(err); }
});

router.delete('/:id', requireAuth, async (req, res, next) => {
  try {
    const doc = await Project.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ error: 'Project not found' });
    res.json({ success: true });
  } catch (err) { next(err); }
});

module.exports = router;
