import { Info } from "lucide-react";

export default function EmptyState({
  title,
  description,
  icon,
}) {
  const Icon = icon || Info;

  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-100 text-slate-500 shadow-sm">
        <Icon size={34} />
      </div>
      <h3 className="mt-6 text-xl font-semibold text-slate-900">{title}</h3>
      <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">{description}</p>
    </div>
  );
}
