export default function Combobox({
  name,
  label,
  value,
  options = [],
  onChange,
  disabled = false,
}) {
  return (
    <div className="flex flex-col space-y-1 mb-12">
      <label className="text-sm font-medium text-gray-600">{label}</label>

      <select
        className="w-full text-sm border border-gray-400 rounded-2xl px-3 py-4 disabled:bg-gray-100"
        name={name}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">-- Pilih --</option>

        {options.map((opt) => (
          <option key={opt.id} value={opt.id}>
            {opt.name}
          </option>
        ))}
      </select>
    </div>
  );
}
