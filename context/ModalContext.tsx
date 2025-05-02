"use client";

import React, { createContext, useState, useContext, ReactNode } from "react";
import WaitlistModal from "@/components/WaitlistModal";

interface ModalContextType {
  openWaitlistModal: () => void;
  closeWaitlistModal: () => void;
  isWaitlistModalOpen: boolean;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [isWaitlistModalOpen, setIsWaitlistModalOpen] = useState(false);

  const openWaitlistModal = () => {
    setIsWaitlistModalOpen(true);
  };

  const closeWaitlistModal = () => {
    setIsWaitlistModalOpen(false);
  };

  return (
    <ModalContext.Provider
      value={{
        openWaitlistModal,
        closeWaitlistModal,
        isWaitlistModalOpen,
      }}
    >
      {children}
      {isWaitlistModalOpen && <WaitlistModal onClose={closeWaitlistModal} />}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (context === undefined) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
}
