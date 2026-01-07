import React from "react";
import { FaChevronDown } from "react-icons/fa";

const ScrollDownArrow = () => {
  return (
    <div className="scroll-down-arrow">
      <FaChevronDown className="arrow-1" />
      <FaChevronDown className="arrow-2" />
      <FaChevronDown className="arrow-3" />
    </div>
  );
};

export default ScrollDownArrow;
