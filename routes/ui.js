const express = require('express');
const Catway = require('../models/Catway');
const Reservation = require('../models/Reservation');
const User = require('../models/User');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.use(requireAuth);

router.get('/dashboard', async (req, res, next) => {
  try {
    const now = new Date();
    const currentReservations = await Reservation.find({
      startDate: { $lte: now },
      endDate: { $gte: now }
    }).sort({ catwayNumber: 1 });

    res.render('dashboard', {
      user: req.session.user,
      today: now,
      currentReservations
    });
  } catch (err) { next(err); }
});

router.get('/ui/catways', async (req, res, next) => {
  try {
    res.render('catways/index', { catways: await Catway.find().sort({ catwayNumber: 1 }) });
  } catch (err) { next(err); }
});

router.post('/ui/catways', async (req, res, next) => {
  try {
    await Catway.create(req.body);
    res.redirect('/ui/catways');
  } catch (err) { next(err); }
});

router.post('/ui/catways/:id/state', async (req, res, next) => {
  try {
    await Catway.findOneAndUpdate(
      { catwayNumber: Number(req.params.id) },
      { catwayState: req.body.catwayState },
      { runValidators: true }
    );
    res.redirect('/ui/catways');
  } catch (err) { next(err); }
});

router.post('/ui/catways/:id/delete', async (req, res, next) => {
  try {
    await Catway.findOneAndDelete({ catwayNumber: Number(req.params.id) });
    res.redirect('/ui/catways');
  } catch (err) { next(err); }
});

router.get('/ui/reservations', async (req, res, next) => {
  try {
    const [reservations, catways] = await Promise.all([
      Reservation.find().sort({ startDate: 1 }),
      Catway.find().sort({ catwayNumber: 1 })
    ]);
    res.render('reservations/index', { reservations, catways });
  } catch (err) { next(err); }
});

router.post('/ui/reservations', async (req, res, next) => {
  try {
    await Reservation.create(req.body);
    res.redirect('/ui/reservations');
  } catch (err) { next(err); }
});

router.post('/ui/reservations/:id/update', async (req, res, next) => {
  try {
    await Reservation.findByIdAndUpdate(
      req.params.id,
      {
        clientName: req.body.clientName,
        boatName: req.body.boatName,
        startDate: req.body.startDate,
        endDate: req.body.endDate
      },
      { runValidators: true }
    );
    res.redirect('/ui/reservations');
  } catch (err) { next(err); }
});

router.post('/ui/reservations/:id/delete', async (req, res, next) => {
  try {
    await Reservation.findByIdAndDelete(req.params.id);
    res.redirect('/ui/reservations');
  } catch (err) { next(err); }
});

router.get('/ui/users', async (req, res, next) => {
  try {
    res.render('users/index', { users: await User.find().sort({ username: 1 }) });
  } catch (err) { next(err); }
});

router.post('/ui/users', async (req, res, next) => {
  try {
    await User.create(req.body);
    res.redirect('/ui/users');
  } catch (err) { next(err); }
});

router.post('/ui/users/:id/update', async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('+password');
    if (!user) return res.redirect('/ui/users');

    user.username = req.body.username;
    user.email = req.body.email;
    if (req.body.password) user.password = req.body.password;
    await user.save();

    res.redirect('/ui/users');
  } catch (err) { next(err); }
});

router.post('/ui/users/:id/delete', async (req, res, next) => {
  try {
    if (req.params.id !== req.session.user.id) {
      await User.findByIdAndDelete(req.params.id);
    }
    res.redirect('/ui/users');
  } catch (err) { next(err); }
});

module.exports = router;
