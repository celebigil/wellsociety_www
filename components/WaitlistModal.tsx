"use client";

import { useState, useRef, FormEvent, useEffect } from "react";
import { createPortal } from "react-dom";

interface WaitlistModalProps {
  onClose: () => void;
}

const WaitlistModal = ({ onClose }: WaitlistModalProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [mounted, setMounted] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Wait until component is mounted to render portal to avoid hydration issues
  useEffect(() => {
    setMounted(true);

    // Add body class to prevent scrolling when modal is open
    document.body.classList.add("overflow-hidden");

    // Add escape key listener for accessibility
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscapeKey);

    // Clean up function
    return () => {
      document.body.classList.remove("overflow-hidden");
      document.removeEventListener("keydown", handleEscapeKey);
    };
  }, [onClose]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      // The Mailchimp audience ID from the user's request
      const audienceId = "0303368b71";

      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          name,
          audienceId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to subscribe");
      }

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) {
      onClose();
    }
  };

  // Return null during SSR
  if (!mounted) return null;

  // Portal only renders on the client
  return createPortal(
    <div
      className="fixed font-body-text inset-0 z-50 flex items-center justify-center p-4 md:p-6 backdrop-blur-sm bg-black/40 transition-all duration-300 ease-in-out membership-modal"
      onClick={handleOverlayClick}
      ref={overlayRef}
      aria-modal="true"
      role="dialog"
      aria-labelledby="modal-title"
    >
      <div
        className="relative bg-white text-black rounded-lg shadow-xl w-full max-w-[50rem] mx-auto membership-modal-content
                  overflow-hidden transition-transform duration-300 ease-in-out"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-black transition-colors z-10 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
          aria-label="Close"
        >
          <span aria-hidden="true" className="text-2xl">
            &times;
          </span>
        </button>

        <div className="p-6 sm:p-8 md:p-10">
          {submitted ? (
            <div className="text-center py-6">
              <h2
                id="modal-title"
                className="font-condensed text-[32px] lg:text-[4rem] mb-[3rem]"
              >
                Thank You!
              </h2>
              <p className="mb-8 text-gray-700">
                You've been added to our waiting list. We'll be in touch soon.
              </p>
              <button
                onClick={onClose}
                className="bg-black text-white font-condensed text-[20px] font-medium px-12 py-4 rounded-full inline-block hover:bg-gray-800 transition-colors duration-300"
              >
                Close
              </button>
            </div>
          ) : (
            <>
              <h2
                id="modal-title"
                className="font-condensed text-[32px] lg:text-[4rem] mb-[5rem] text-center"
              >
                Join the Waiting List
              </h2>

              {error && (
                <div className="bg-red-800/40 text-red-200 p-4 mb-6 rounded-lg">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-6">
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="Name"
                    className="w-full bg-transparent font-body text-[16px] border border-black/40 rounded-full px-10 lg:px-6 py-6 text-black placeholder-black/70 focus:outline-none focus:border-black"
                  />
                </div>

                <div className="mb-8">
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="Email *"
                    className="w-full bg-transparent font-body text-[16px] border border-black/40 rounded-full px-10 lg:px-6 py-6 text-black placeholder-black/70 focus:outline-none focus:border-black"
                  />
                </div>

                <div className="flex flex-col sm:flex-row justify-between gap-4 mt-[5rem]">
                  <button
                    type="button"
                    onClick={onClose}
                    className="font-condensed border-black text-[20px] font-medium px-6 py-3 borde uppercase tracking-wider hover:bg-black hover:text-white transition-colors rounded-full order-2 sm:order-1"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-black text-white font-condensed text-[20px] font-medium px-12 py-4 rounded-full inline-block hover:bg-gray-800 transition-colors duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed order-1 sm:order-2"
                  >
                    {isSubmitting ? "Submitting..." : "Join"}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default WaitlistModal;
