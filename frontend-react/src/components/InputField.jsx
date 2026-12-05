function InputField({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-slate-300 font-medium">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="bg-slate-800 border border-slate-700 rounded-lg p-3 text-white outline-none focus:border-emerald-500"
      />
    </div>
  )
}

export default InputField