import React from "react";

function Button({ text, color = "#a58bff", variant = "solid", onClick, type = "button", disabled = false }) {
  return (
    <button
      type={type}
      className={`ui-button button-${variant}`}
      style={{ "--button-color": color }}
      onClick={onClick}
      disabled={disabled}
    >
      {text}
    </button>
  );
}

export default Button;