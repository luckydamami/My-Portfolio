import { useState } from "react";
import {
  ArrowUpRight,
  Send,
  Mail,
  MessageSquare,
  LoaderCircle,
} from "lucide-react";

import SectionHeading from "../components/ui/SectionHeading.jsx";
import { sendContactMessage } from "../services/contactService.js";

const initialFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function ContactSection() {
  const [formData, setFormData] = useState(initialFormData);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const [fieldErrors, setFieldErrors] = useState({});

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    // Clear previous error for the edited field
    setFieldErrors((previousErrors) => ({
      ...previousErrors,
      [name]: "",
    }));

    setStatus({
      type: "",
      message: "",
    });
  };

  // Handle form submission
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);

    setStatus({
      type: "",
      message: "",
    });

    setFieldErrors({});

    try {
      // Send contact form data to backend
      const response = await sendContactMessage({
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      });

      // Show success message
      setStatus({
        type: "success",
        message: response.message,
      });

      // Reset form after successful submission
      setFormData(initialFormData);
    } catch (error) {
      // Show backend validation errors
      if (error.details) {
        setFieldErrors(error.details);
      }

      // Handle network errors
      const errorMessage =
        error.name === "TypeError"
          ? "Unable to connect to the server. Please try again."
          : error.message;

      setStatus({
        type: "error",
        message: errorMessage || "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses =
    "mt-2 w-full rounded-xl border border-border bg-white px-4 py-3.5 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-accent focus:ring-2 focus:ring-accent/10";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border bg-white px-6 py-24 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="07 / CONTACT"
          title="Let's start a conversation."
          description="Have an opportunity, collaboration idea or just want to connect? Send me a message."
          id="contact-heading"
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Contact Information */}
          <div className="flex flex-col justify-between gap-10">
            <div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                <MessageSquare size={26} />
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                Have something in mind?
              </h3>

              <p className="mt-4 max-w-sm text-sm leading-8 text-muted">
                I'm interested in entry-level software development
                opportunities, internships and meaningful collaborations. Feel
                free to reach out using the contact form.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-paper p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-accent/10 p-3 text-accent">
                  <Mail size={20} />
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    Contact through email form
                  </p>

                  <p className="mt-1 text-xs text-muted">
                    Send a message directly from this website.
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-border pt-5">
                <p className="text-xs leading-6 text-muted">
                  I appreciate every genuine professional connection and
                  opportunity.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-border bg-paper p-6 shadow-sm md:p-9">
            <h3 className="text-xl font-bold">Send me a message</h3>

            <p className="mt-2 text-sm text-muted">
              Fill in the details below and I'll receive your message.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              {/* Name and Email */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="text-sm font-semibold"
                  >
                    Your Name *
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    autoComplete="name"
                    maxLength={80}
                    required
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={
                      fieldErrors.name ? "name-error" : undefined
                    }
                    className={inputClasses}
                  />

                  {fieldErrors.name && (
                    <p id="name-error" className="mt-2 text-xs text-red-600">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="text-sm font-semibold"
                  >
                    Email Address *
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    maxLength={254}
                    required
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={
                      fieldErrors.email ? "email-error" : undefined
                    }
                    className={inputClasses}
                  />

                  {fieldErrors.email && (
                    <p id="email-error" className="mt-2 text-xs text-red-600">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="text-sm font-semibold"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What would you like to discuss?"
                  maxLength={120}
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={
                    fieldErrors.subject ? "subject-error" : undefined
                  }
                  className={inputClasses}
                />

                {fieldErrors.subject && (
                  <p id="subject-error" className="mt-2 text-xs text-red-600">
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="text-sm font-semibold"
                >
                  Your Message *
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows={5}
                  maxLength={3000}
                  required
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={
                    fieldErrors.message ? "message-error" : undefined
                  }
                  className={`${inputClasses} resize-y`}
                />

                {fieldErrors.message && (
                  <p id="message-error" className="mt-2 text-xs text-red-600">
                    {fieldErrors.message}
                  </p>
                )}

                <p className="mt-2 text-right text-xs text-muted">
                  {formData.message.length}/3000
                </p>
              </div>

              {/* Success / Error Feedback */}
              {status.message && (
                <div
                  role={status.type === "error" ? "alert" : "status"}
                  aria-live="polite"
                  className={`rounded-xl p-4 text-sm ${
                    status.type === "success"
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {status.message}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-accent px-7 py-4 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle size={18} className="animate-spin" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={17} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
