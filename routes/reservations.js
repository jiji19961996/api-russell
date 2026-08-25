const express = require('express');
const mongoose = require('mongoose');
const Reservation = require('../models/Reservation');
const Catway = require('../models/Catway');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();
router.use(requireAuth);

async function ensureCatwayExists(catwayNumber) {
  return Catway.findOne({ catwayNumber });
}

// GET /catways/:id/reservations
router.get('/:id/reservations', async (req, res, next) => {
  try {
    const catwayNumber = Number(req.params.id);
    if (!(await ensureCatwayExists(catwayNumber))) {
      return res.status(404).json({ error: 'Catway introuvable' });
    }
    const reservations = await Reservation.find({ catwayNumber }).sort({ startDate: 1 });
    res.json(reservations);
  } catch (err) { next(err); }
});

// GET /catways/:id/reservations/:idReservation
router.get('/:id/reservations/:idReservation', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.idReservation)) {
      return res.status(400).json({ error: 'Identifiant de réservation invalide' });
    }

    const reservation = await Reservation.findOne({
      _id: req.params.idReservation,
      catwayNumber: Number(req.params.id)
    });

    if (!reservation) return res.status(404).json({ error: 'Réservation introuvable' });
    res.json(reservation);
  } catch (err) { next(err); }
});

// POST /catways/:id/reservations
router.post('/:id/reservations', async (req, res, next) => {
  try {
    const catwayNumber = Number(req.params.id);

    if (!(await ensureCatwayExists(catwayNumber))) {
      return res.status(404).json({ error: 'Catway introuvable' });
    }

    const startDate = new Date(req.body.startDate);
    const endDate = new Date(req.body.endDate);

    const overlap = await Reservation.findOne({
      catwayNumber,
      startDate: { $lte: endDate },
      endDate: { $gte: startDate }
    });

    if (overlap) {
      return res.status(409).json({ error: 'Le catway est déjà réservé sur cette période' });
    }

    const reservation = await Reservation.create({
      catwayNumber,
      clientName: req.body.clientName,
      boatName: req.body.boatName,
      startDate,
      endDate
    });

    res.status(201).json(reservation);
  } catch (err) { next(err); }
});

// PUT /catways/:id/reservations/:idReservation
router.put('/:id/reservations/:idReservation', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.idReservation)) {
      return res.status(400).json({ error: 'Identifiant de réservation invalide' });
    }

    const update = {};
    ['clientName', 'boatName', 'startDate', 'endDate'].forEach(field => {
      if (req.body[field] !== undefined) update[field] = req.body[field];
    });

    const reservation = await Reservation.findOneAndUpdate(
      {
        _id: req.params.idReservation,
        catwayNumber: Number(req.params.id)
      },
      { $set: update },
      { new: true, runValidators: true }
    );

    if (!reservation) return res.status(404).json({ error: 'Réservation introuvable' });
    res.json(reservation);
  } catch (err) { next(err); }
});

// DELETE /catways/:id/reservations/:idReservation
router.delete('/:id/reservations/:idReservation', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.idReservation)) {
      return res.status(400).json({ error: 'Identifiant de réservation invalide' });
    }

    const reservation = await Reservation.findOneAndDelete({
      _id: req.params.idReservation,
      catwayNumber: Number(req.params.id)
    });

    if (!reservation) return res.status(404).json({ error: 'Réservation introuvable' });
    res.status(204).end();
  } catch (err) { next(err); }
});

module.exports = router;
