const mongoose = require("mongoose");
const Booking = require("../models/Booking");
const Service = require("../models/Service");

const createBooking = async (req, res, next) => {
  try {
    const { serviceId } = req.body;

    if (!serviceId) {
      return res.status(400).json({ message: "serviceId is required" });
    }

    if (!mongoose.Types.ObjectId.isValid(serviceId)) {
      return res.status(400).json({ message: "Invalid service id" });
    }

    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    const booking = await Booking.create({
      userId: req.user.id,
      serviceId,
      status: "pending",
    });

    return res.status(201).json({
      message: "Booking created successfully",
      booking,
    });
  } catch (error) {
    return next(error);
  }
};

const getUserBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ userId: req.user.id })
      .populate("serviceId", "title description price category image")
      .sort({ createdAt: -1 });

    return res.status(200).json({ bookings });
  } catch (error) {
    return next(error);
  }
};

const getProviderBookings = async (req, res, next) => {
  try {
    const services = await Service.find({ providerId: req.user.id }).select("_id");
    const serviceIds = services.map((service) => service._id);

    const bookings = await Booking.find({ serviceId: { $in: serviceIds } })
      .populate("serviceId", "title price category")
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({ bookings });
  } catch (error) {
    return next(error);
  }
};

const updateBookingStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid booking id" });
    }

    if (!["pending", "accepted", "completed"].includes(status)) {
      return res
        .status(400)
        .json({ message: "status must be pending, accepted, or completed" });
    }

    const booking = await Booking.findById(id).populate("serviceId", "providerId");
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.serviceId?.providerId?.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        message: "Forbidden: you can only update bookings for your services",
      });
    }

    booking.status = status;
    await booking.save();

    return res.status(200).json({
      message: "Booking status updated successfully",
      booking,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createBooking,
  getUserBookings,
  getProviderBookings,
  updateBookingStatus,
};