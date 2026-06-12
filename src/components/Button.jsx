function Button({
  text,
  onClick,
  type = "primary",
  disabled = false,
}) {
  return (
    <button
      className={`btn ${
        type === "primary"
          ? "btn-primary"
          : "btn-secondary"
      }`}
      onClick={onClick}
      disabled={disabled}
    >
      {text}
    </button>
  );
}

export default Button;