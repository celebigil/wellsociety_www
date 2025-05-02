"use client";

import { useState, useRef, FormEvent, useEffect } from "react";
import { createPortal } from "react-dom";

interface MembershipModalProps {
  onClose: () => void;
}

const MembershipModal = ({ onClose }: MembershipModalProps) => {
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
  }, []);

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 text-white membership-modal"
      onClick={handleOverlayClick}
      ref={overlayRef}
    >
      <div className="bg-black border border-gray-800 p-12 w-full max-w-md mx-4 rounded-lg membership-modal-content">
        {submitted ? (
          <div className="text-center">
            <h2 className="font-h2 text-3xl mb-6">Thank You!</h2>
            <p className="mb-8">
              You've been added to our waiting list. We'll be in touch soon.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-white text-black uppercase tracking-wider hover:bg-gray-200 transition-colors"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <h2 className="font-h2 text-3xl mb-6 text-center">
              Join the Waiting List
            </h2>

            {error && (
              <div className="bg-red-800/40 text-red-200 p-4 mb-6 rounded">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label
                  htmlFor="name"
                  className="block mb-2 uppercase tracking-wider text-sm"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-gray-900 border border-gray-700 p-3 text-white focus:outline-none focus:border-white"
                />
              </div>

              <div className="mb-8">
                <label
                  htmlFor="email"
                  className="block mb-2 uppercase tracking-wider text-sm"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-gray-900 border border-gray-700 p-3 text-white focus:outline-none focus:border-white"
                />
              </div>

              <div className="flex justify-between gap-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-3 border border-white uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 bg-white text-black uppercase tracking-wider hover:bg-gray-200 transition-colors disabled:opacity-50"
                >
                  {isSubmitting ? "Submitting..." : "Join"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>,
    document.body
  );
};

export default MembershipModal;
