const express = require('express');
const User = require('../models/User');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();
router.use(requireAuth);

// GET /users
router.get('/', async (req, res, next) => {
  try {
    res.json(await User.find().sort({ username: 1 }));
  } catch (err) { next(err); }
});

// GET /users/:email
router.get('/:email', async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.params.email.toLowerCase() });
    if (!user) return res.status(404).json({ error: 'Utilisateur introuvable' });
    res.json(user);
  } catch (err) { next(err); }
});

// POST /users
router.post('/', async (req, res, next) => {
  try {
    const user = await User.create(req.body);
    const safeUser = await User.findById(user._id);
    res.status(201).json(safeUser);
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ error: 'Email déjà utilisé' });
    next(err);
  }
});

// PUT /users/:email
router.put('/:email', async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.params.email.toLowerCase() }).select('+password');
    if (!user) return res.status(404).json({ error: 'Utilisateur introuvable' });

    if (req.body.username !== undefined) user.username = req.body.username;
    if (req.body.email !== undefined) user.email = req.body.email;
    if (req.body.password !== undefined && req.body.password !== '') user.password = req.body.password;

    await user.save();
    const safeUser = await User.findById(user._id);
    res.json(safeUser);
  } catch (err) { next(err); }
});

// DELETE /users/:email
router.delete('/:email', async (req, res, next) => {
  try {
    const user = await User.findOneAndDelete({ email: req.params.email.toLowerCase() });
    if (!user) return res.status(404).json({ error: 'Utilisateur introuvable' });
    res.status(204).end();
  } catch (err) { next(err); }
});

module.exports = router;
