type FireAnalysisProps = {
  fireTarget4: number
  fireTarget45: number
  passiveIncome: number
}

export default function FireAnalysis({
  fireTarget4,
  fireTarget45,
  passiveIncome,
}: FireAnalysisProps) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
      <h2 className="text-2xl font-semibold mb-6">
        FIRE Analysis
      </h2>

      <div className="space-y-5">

        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5">
          <div className="text-zinc-400 text-sm">
            4.0% Withdrawal
          </div>

          <div className="text-4xl font-bold mt-3">
            ${(fireTarget4 / 1000000).toFixed(2)}M
          </div>

          <div className="text-sm text-zinc-500 mt-2">
            Required invested assets
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5">
          <div className="text-zinc-400 text-sm">
            4.5% Withdrawal
          </div>

          <div className="text-4xl font-bold mt-3">
            ${(fireTarget45 / 1000000).toFixed(2)}M
          </div>

          <div className="text-sm text-zinc-500 mt-2">
            Aggressive withdrawal model
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5">
          <div className="text-zinc-400 text-sm">
            Current Passive Income
          </div>

          <div className="text-4xl font-bold mt-3">
            ${passiveIncome.toLocaleString()}/year
          </div>

          <div className="text-sm text-zinc-500 mt-2">
            Current cash flow coverage
          </div>
        </div>

      </div>
    </div>
  )
}