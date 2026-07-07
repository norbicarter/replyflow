type Props = {
  label: string;
  options: string[];
};

export default function SelectField({
  label,
  options,
}: Props) {
  return (
    <div>
      <label className="mb-2 block font-medium text-slate-700">
        {label}
      </label>

      <select className="w-full rounded-xl border border-slate-300 bg-white p-3 transition focus:border-orange-500 focus:outline-none">
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}