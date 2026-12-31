"use client";
import { useState, FormEvent} from "react";

interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  queryType: string;
  message: string;
  consent: boolean;
}
interface ContactFormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  queryType?: string;
  message?: string;
  consent?: string;
}
export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    firstName: "",
    lastName: "",
    email: "",
    queryType: "",
    message: "",
    consent: false,
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<ContactFormErrors>>({});
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors: Partial<ContactFormErrors> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.queryType) {
      newErrors.queryType = "Please select a query type";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    if (!formData.consent) {
      newErrors.consent = "Consent is required";
    }

    setErrors(newErrors);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setIsSubmitted(false);
      return;
    }

    setIsSubmitted(true);

    console.log("Form submitted:", formData);
  };
  return (
    <main className="mx-auto min-h-screen w-full max-w-2xl bg-white text-gray-600">
      <h1 className="text-color-black mb-10 text-2xl">Contact US</h1>
      <div>
        <form onSubmit={handleSubmit} noValidate>
          <div className="grid gap-4 grid-cols-2 sm:grid-cols-1 lg:grid-cols-2 w-full space-y-10">
            <div className="flex flex-col">
              <label htmlFor="Fname">Name:</label>
              <input
                type="text"
                id="Fname"
                placeholder="First Name"
                name="firstName"
                aria-invalid={Boolean(errors.firstName)}
                aria-describedby={
                  errors.firstName ? "firstName-error" : undefined
                }
                className="w-full border border-gray-300 rounded-lg px-5 py-2"
                value={formData.firstName}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    firstName: e.target.value,
                  }))
                }
              />
              {errors.firstName && (
                <p id="firstName-error" className="mt-1 text-sm text-red-600">
                  {errors.firstName}
                </p>
              )}
            </div>
            <div className="flex flex-col">
              <label htmlFor="lastName">Last Name</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                placeholder="Please enter your email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                className="w-full rounded-lg border border-gray-300 px-5 py-2"
                value={formData.lastName}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    email: e.target.value,
                  }))
                }
              />
              {errors.lastName && (
                <p className="mt-1 text-sm text-red-600">{errors.lastName}</p>
              )}
            </div>
          </div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            placeholder="Please enter your email"
            className="w-full border border-gray-300 rounded-lg px-5 py-2"
            value={formData.email}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, email: e.target.value }))
            }
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-sm text-red-600">
              {errors.email}
            </p>
          )}
          <fieldset className=" mt-6">
            <legend>Query Type</legend>
            <div className="grid grid-cols-2 gap-4">
              <label className=" flex items-center mb-5 border border-gray-300 p-3 rounded-lg">
                <input
                  type="radio"
                  name="queryType"
                  value="General"
                  checked={formData.queryType === "General"}
                  onChange={(e) =>
                    setFormData({
                      ...formData,

                      queryType: e.target.value,
                    })
                  }
                />
                General Enquiry
              </label>
              <label className=" flex items-center mb-5 border border-gray-300 p-3 rounded-lg">
                <input
                  type="radio"
                  name="queryType"
                  value="Support"
                  checked={formData.queryType === "Support"}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      queryType: e.target.value,
                    })
                  }
                />
                Support Request
              </label>
            </div>
          </fieldset>
          <div className="flex flex-col">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              placeholder="message"
              cols={20}
              rows={5}
              className="border border-gray-600 rounded-lg"
              value={formData.message}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, message: e.target.value }))
              }
            ></textarea>
            {errors.message && (
              <p className="mt-1 text-sm text-red-600">{errors.message}</p>
            )}
          </div>
          <div className="flex gap-3 mt-6">
            <input
              type="checkbox"
              id="consent"
              name="consent"
              checked={formData.consent}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, consent: e.target.checked }))
              }
            />
            {errors.consent && (
              <p className="mt-1 text-sm text-red-600">{errors.consent}</p>
            )}
            <label htmlFor="consent">
              I consent to being contacted by the team
            </label>
          </div>
          <button
            type="submit"
            className="border border-gray-600 rounded-lg mt-3 w-full bg-green-600 text-white px-2 py-2 "
          >
            Submit
          </button>
        </form>
        {isSubmitted && (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 rounded-lg bg-green-100 p-4 text-green-800"
          >
            Thank you for contacting us! Your message has been submitted
            successfully.
          </div>
        )}
      </div>
    </main>
  );
}
