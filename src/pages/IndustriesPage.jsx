import React from "react";
import IndustriesSection from "../components/home/IndustriesSection";
import ContactSection from "../components/home/ContactSection";
import { useAppNavigate } from "../navigation";

export default function IndustriesPage() {
  const onNavigate = useAppNavigate();

  return (
    <>
      <IndustriesSection onNavigate={onNavigate} />
      <ContactSection onNavigate={onNavigate} />
    </>
  );
}
