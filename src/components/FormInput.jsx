export default function FormInput({ label, name, type = "text", value, onChange, required = false, isTextarea = false }) {
  return (
    <div className="form-group">
      <label>{label}</label>
      {isTextarea ? (
        <textarea 
          name={name} 
          value={value} 
          onChange={onChange} 
          required={required}
          rows="4"
        />
      ) : (
        <input 
          type={type} 
          name={name} 
          value={value} 
          onChange={onChange} 
          required={required}
        />
      )}
    </div>
  );
}