type Props = {
  label: string;
  value: string;
};

export default function TextareaField({
  label,
  value,
}: Props) {
  return (
    <div>
      <label className="mb-3 block font-semibold">
        {label}
      </label>

      <textarea
        rows={10}
        defaultValue={value}
        className="w-full rounded-xl border border-slate-300 p-5 focus:border-orange-500 focus:outline-none"
      />
    </div>
  );
}