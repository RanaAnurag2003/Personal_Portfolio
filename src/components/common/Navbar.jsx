import React from "react";
import NavbarTwo from "../ui/navbar-section-2";

const Navbar = ({ onNavigate, currentPage }) => {
  return <NavbarTwo onNavigate={onNavigate} currentPage={currentPage} />;
};

export default Navbar;
