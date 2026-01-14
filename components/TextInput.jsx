export default function TextInput({
    label,
    value,
    onChange,
    placeHolder,
    type = "text",
}) {
    return (
        <div className="field">
            <label className="label">{label}</label>
            <input
                type={type}
                value={value}
                placeholder={placeHolder}
                onChange={(e) => onChange(e.target.value)}
                className="input"
            />
        </div>
    );
}
