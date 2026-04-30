import React from "react";

const Card = ({ children, className = "" }) => {
  return <div className={`card p-3 shadow-sm ${className}`}>{children}</div>;
};

export default Card;
