function InputField({
  label,
  type = "text",
  placeholder = "",
  required = false,
}) {
  return (
    <div className="input-wrapper">
      <label className="floating-label">
        {label}
        {required && (
          <span className="required-star">*</span>
        )}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        className="input-field"
      />
    </div>
  );
}

export default InputField;