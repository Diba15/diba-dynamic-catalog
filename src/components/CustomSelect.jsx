export default function CustomSelect({ name, placeholder, value, onChange, options, disabled = false }) {
    return (
        <select
            name={name}
            value={value}
            onChange={onChange}
            disabled={disabled}
            className="rounded border p-2 disabled:bg-gray-100 disabled:text-gray-400"
        >
            <option value="">{placeholder}</option>
            {options.map((item) => (
                <option key={item.id} value={item.id}>
                    {item.name}
                </option>
            ))}
        </select>
    );
}