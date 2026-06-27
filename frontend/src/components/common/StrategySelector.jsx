export default function StrategySelector({
  strategy,
  onChange,
}) {
  return (
    <div className="flex items-center gap-3">

      <label className="font-semibold">
        Routing Strategy
      </label>

      <select
        value={strategy}
        onChange={(e) => onChange(e.target.value)}
        className="border rounded-lg px-3 py-2"
      >
        <option value="RULE_BASED">
          RULE BASED
        </option>

        <option value="AI">
          AI
        </option>

      </select>

    </div>
  );
}