const express = require('express');
const Catway = require('../models/Catway');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.use(requireAuth);

// GET /catways
router.get('/', async (req, res, next) => {
  try {
    res.json(await Catway.find().sort({ catwayNumber: 1 }));
  } catch (err) { next(err); }
});

// GET /catways/:id
router.get('/:id', async (req, res, next) => {
  try {
    const catway = await Catway.findOne({ catwayNumber: Number(req.params.id) });
    if (!catway) return res.status(404).json({ error: 'Catway introuvable' });
    res.json(catway);
  } catch (err) { next(err); }
});

// POST /catways
router.post('/', async (req, res, next) => {
  try {
    const catway = await Catway.create({
      catwayNumber: req.body.catwayNumber,
      catwayType: req.body.catwayType,
      catwayState: req.body.catwayState
    });
    res.status(201).json(catway);
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ error: 'catwayNumber déjà utilisé' });
    next(err);
  }
});

// PUT /catways/:id
// Conformément au brief, seul catwayState est modifiable.
router.put('/:id', async (req, res, next) => {
  try {
    if (req.body.catwayNumber !== undefined || req.body.catwayType !== undefined) {
      return res.status(400).json({
        error: 'catwayNumber et catwayType ne sont pas modifiables'
      });
    }

    const catway = await Catway.findOneAndUpdate(
      { catwayNumber: Number(req.params.id) },
      { $set: { catwayState: req.body.catwayState } },
      { new: true, runValidators: true }
    );

    if (!catway) return res.status(404).json({ error: 'Catway introuvable' });
    res.json(catway);
  } catch (err) { next(err); }
});

// DELETE /catways/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const catway = await Catway.findOneAndDelete({ catwayNumber: Number(req.params.id) });
    if (!catway) return res.status(404).json({ error: 'Catway introuvable' });
    res.status(204).end();
  } catch (err) { next(err); }
});

module.exports = router;
