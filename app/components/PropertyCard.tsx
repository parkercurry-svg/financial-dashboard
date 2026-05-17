type PropertyCardProps = {
  name: string
  value: string
  equity: string
  mortgage: string
  rate: string
  payoff: string
  cashflow: string
  status: string
  fireImpact: string
  efficiency: string
}

export default function PropertyCard({
  name,
  value,
  equity,
  mortgage,
  rate,
  payoff,
  cashflow,
  status,
  fireImpact,
  efficiency,
}: PropertyCardProps) {
  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5">
      <div className="flex justify-between">
        <div>
          <div className="text-xl font-semibold">
            {name}
          </div>

          <div className="text-zinc-400 text-sm mt-1">
            {status}
          </div>
        </div>

        <div className="bg-zinc-800 rounded-full px-3 py-1 text-sm">
          {cashflow}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6">
        <div>
          <div className="text-zinc-500 text-sm">
            Value
          </div>

          <div className="text-2xl font-bold mt-2">
            {value}
          </div>
        </div>

        <div>
          <div className="text-zinc-500 text-sm">
            Equity
          </div>

          <div className="text-2xl font-bold mt-2">
            {equity}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-5">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <div className="text-xs text-zinc-500">
            Mortgage
          </div>

          <div className="text-lg font-semibold mt-2">
            {mortgage}
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <div className="text-xs text-zinc-500">
            Payoff
          </div>

          <div className="text-lg font-semibold mt-2">
            {payoff}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-5">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-3">
          <div className="text-xs text-zinc-500">
            FIRE Impact
          </div>

          <div className="text-sm font-semibold mt-1">
            {fireImpact}
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-3">
          <div className="text-xs text-zinc-500">
            Efficiency
          </div>

          <div className="text-sm font-semibold mt-1">
            {efficiency}
          </div>
        </div>
      </div>

      <button className="mt-5 w-full bg-white text-black py-3 rounded-xl font-medium hover:opacity-90 transition">
        What If I Sell This?
      </button>
    </div>
  )
}