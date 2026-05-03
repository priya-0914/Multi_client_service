const mongoose = require("mongoose");
const Service = require("../models/Service");

const validateServiceInput = ({ title, description, category, price }) => {
  if (!title || !description || !category || price === undefined) {
    return "title, description, category, and price are required";
  }

  const numericPrice = Number(price);
  if (Number.isNaN(numericPrice) || numericPrice < 0) {
    return "price must be a valid non-negative number";
  }

  return "";
};

const createService = async (req, res, next) => {
  try {
    const { title, description, category, price, image } = req.body;

    const validationMessage = validateServiceInput({
      title,
      description,
      category,
      price,
    });

    if (validationMessage) {
      return res.status(400).json({ message: validationMessage });
    }

    const service = await Service.create({
      title,
      description,
      category,
      price: Number(price),
      image: image || "",
      providerId: req.user.id,
    });

    return res.status(201).json({
      message: "Service created successfully",
      service,
    });
  } catch (error) {
    return next(error);
  }
};

const getAllServices = async (req, res, next) => {
  try {
    const services = await Service.find()
      .populate("providerId", "name email role")
      .sort({ createdAt: -1 });
    return res.status(200).json({ services });
  } catch (error) {
    return next(error);
  }
};

const getServiceById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid service id" });
    }

    const service = await Service.findById(id).populate(
      "providerId",
      "name email role"
    );

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    return res.status(200).json({ service });
  } catch (error) {
    return next(error);
  }
};

const updateService = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, category, price, image } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid service id" });
    }

    const service = await Service.findById(id);

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    if (service.providerId.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        message: "Forbidden: you can only update your own services",
      });
    }

    if (price !== undefined) {
      const numericPrice = Number(price);
      if (Number.isNaN(numericPrice) || numericPrice < 0) {
        return res
          .status(400)
          .json({ message: "price must be a valid non-negative number" });
      }
      service.price = numericPrice;
    }

    if (title !== undefined) service.title = title;
    if (description !== undefined) service.description = description;
    if (category !== undefined) service.category = category;
    if (image !== undefined) service.image = image;

    await service.save();

    return res.status(200).json({
      message: "Service updated successfully",
      service,
    });
  } catch (error) {
    return next(error);
  }
};

const deleteService = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid service id" });
    }

    const service = await Service.findById(id);

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    if (service.providerId.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        message: "Forbidden: you can only delete your own services",
      });
    }

    await service.deleteOne();

    return res.status(200).json({
      message: "Service deleted successfully",
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createService,
  getAllServices,
  getServiceById,
  updateService,
  deleteService,
};