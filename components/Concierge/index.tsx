"use client";

import Image from "next/image";
import { useState, FormEvent } from "react";
import Footer from "@/components/Footer";
import { useIsMobile } from "@/hooks/useIsMobile";

interface FormState {
  name: string;
  lastName: string;
  email: string;
  message: string;
}

export default function ConciergeForm() {
  const [formState, setFormState] = useState<FormState>({
    name: "",
    lastName: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<{
    success?: boolean;
    message?: string;
  }>({});
  const isMobile = useIsMobile();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formState.email) {
      setFormStatus({
        success: false,
        message: "Email is required",
      });
      return;
    }

    if (!formState.message) {
      setFormStatus({
        success: false,
        message: "Message is required",
      });
      return;
    }

    setIsSubmitting(true);
    setFormStatus({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formState),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send message");
      }

      // Success - clear form and show success message
      setFormState({
        name: "",
        lastName: "",
        email: "",
        message: "",
      });

      setFormStatus({
        success: true,
        message: "Your message has been sent successfully!",
      });
    } catch (error) {
      console.error("Form submission error:", error);
      setFormStatus({
        success: false,
        message:
          error instanceof Error ? error.message : "Failed to send message",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section
        id="concierge"
        className="relative min-h-screen w-full py-24 flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 w-full h-full z-0">
          <Image
            src="/images/concierge.png"
            alt="Concierge background"
            layout="fill"
            objectFit="cover"
            className="opacity-50"
          />
          <div className="absolute inset-0 bg-black/30 z-10"></div>
        </div>

        <div className="container mx-auto px-[6rem] lg:px-6 relative z-20 max-w-[1024px]">
          <h2 className="font-condensed text-[32px] lg:text-[64px] text-white mb-12">
            Contact Us
          </h2>

          {formStatus.message && (
            <div
              className={`text-[14px] lg:text-[1.6rem] mb-6 p-4 rounded-lg ${
                formStatus.success
                  ? "bg-green-800/40 text-green-200"
                  : "bg-red-800/40 text-red-200"
              }`}
            >
              {formStatus.message}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10 lg:gap-y-6"
          >
            <div className="flex flex-col gap-10 lg:gap-6 cform">
              <div>
                <input
                  type="text"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="Name"
                  className="w-full bg-transparent font-body text-[16px] border border-white/40 rounded-full px-10 lg:px-6 py-6 text-white placeholder-white/70 focus:outline-none focus:border-white"
                />
              </div>
              <div>
                <input
                  type="text"
                  name="lastName"
                  value={formState.lastName}
                  onChange={handleChange}
                  placeholder="Last Name"
                  className="w-full bg-transparent font-body text-[16px] border border-white/40 rounded-full px-10 lg:px-6 py-6 text-white placeholder-white/70 focus:outline-none focus:border-white"
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="Email *"
                  required
                  className="w-full bg-transparent font-body text-[16px] border border-white/40 rounded-full px-10 lg:px-6 py-6 text-white placeholder-white/70 focus:outline-none focus:border-white"
                />
              </div>
              {!isMobile && (
                <div className="mt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-white text-blue font-condensed text-[20px] font-medium px-12 w-[18rem] py-6 rounded-full inline-block hover:bg-gray-200 transition-colors duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Sending..." : "Send"}
                  </button>
                </div>
              )}
            </div>

            <div>
              <textarea
                name="message"
                value={formState.message}
                onChange={handleChange}
                placeholder="Message"
                required
                rows={8}
                className="w-full h-full bg-transparent font-body text-[16px] border border-white/40 rounded-[20px] px-10 lg:px-6 py-12 lg:py-4 text-white placeholder-white/70 focus:outline-none focus:border-white resize-none"
              ></textarea>
            </div>

            {isMobile && (
              <div className="mt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-white text-blue font-condensed text-[20px] font-medium px-12 w-[18rem] py-6 rounded-full inline-block hover:bg-gray-200 transition-colors duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Send"}
                </button>
              </div>
            )}
          </form>
        </div>
      </section>
      <Footer />
    </>
  );
}
