type Props = {
  label: string;
  defaultChecked?: boolean;
};

export default function CheckboxField({
  label,
  defaultChecked = false,
}: Props) {
  return (
    <label className="flex items-center gap-3">
      <input
        type="checkbox"
        defaultChecked={defaultChecked}
        className="h-5 w-5 accent-orange-500"
      />

      <span>{label}</span>
    </label>
  );
}