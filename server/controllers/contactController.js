import ContactMessage from "../models/ContactMessage.js";

// Create Contact Message
export const createContactMessage = async (req, res, next) => {
  try {
    // Get form data
    const { name, email, subject = "", message } = req.body ?? {};

    // Check data types
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof subject !== "string" ||
      typeof message !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid input data.",
      });
    }

    // Remove unnecessary spaces
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    // Validation
    const errors = {};

    if (!cleanName) {
      errors.name = "Name is required.";
    } else if (cleanName.length > 80) {
      errors.name = "Name cannot exceed 80 characters.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!cleanEmail) {
      errors.email = "Email is required.";
    } else if (!emailRegex.test(cleanEmail)) {
      errors.email = "Please enter a valid email address.";
    }

    if (cleanSubject.length > 120) {
      errors.subject = "Subject cannot exceed 120 characters.";
    }

    if (!cleanMessage) {
      errors.message = "Message is required.";
    } else if (cleanMessage.length > 3000) {
      errors.message = "Message cannot exceed 3000 characters.";
    }

    // Return validation errors
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        message: "Please correct the form errors.",
        errors,
      });
    }

    // Save message in MongoDB
    const contactMessage = await ContactMessage.create({
      name: cleanName,
      email: cleanEmail,
      subject: cleanSubject,
      message: cleanMessage,
    });

    // Send success response
    return res.status(201).json({
      success: true,
      message: "Your message has been sent successfully!",
      data: {
        id: contactMessage._id,
        createdAt: contactMessage.createdAt,
      },
    });
  } catch (error) {
    // Handle Mongoose validation errors
    if (error.name === "ValidationError") {
      const validationErrors = Object.fromEntries(
        Object.entries(error.errors).map(([field, fieldError]) => [
          field,
          fieldError.message,
        ]),
      );

      return res.status(400).json({
        success: false,
        message: "Database validation failed.",
        errors: validationErrors,
      });
    }

    // Pass unexpected errors to error middleware
    next(error);
  }
};
