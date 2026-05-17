type OpportunityCostEngineProps = {
  monthlySavings: number
  setMonthlySavings: (value: number) => void

  investmentReturn: number
  setInvestmentReturn: (value: number) => void

  extraMortgagePayment: number
  setExtraMortgagePayment: (value: number) => void

  currentInvestments: number
  fireTarget: number
}

function calculateYearsToFI({
  currentInvestments,
  annualContribution,
  annualReturn,
  target,
}: {
  currentInvestments: number
  annualContribution: number
  annualReturn: number
  target: number
}) {
  let years = 0
  let portfolio = currentInvestments

  while (portfolio < target && years < 100) {
    portfolio =
      portfolio * (1 + annualReturn) +
      annualContribution

    years++
  }

  return years
}

export default function OpportunityCostEngine({
  monthlySavings,
  setMonthlySavings,

  investmentReturn,
  setInvestmentReturn,

  extraMortgagePayment,
  setExtraMortgagePayment,

  currentInvestments,
  fireTarget,
}: OpportunityCostEngineProps) {

  const projectedYearsToFI =
    calculateYearsToFI({
      currentInvestments,
      annualContribution: monthlySavings * 12,
      annualReturn: investmentReturn / 100,
      target: fireTarget,
    })

  const projectedPortfolio =
    Math.round(
      currentInvestments *
      Math.pow(
        1 + investmentReturn / 100,
        projectedYearsToFI
      )
    )

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">

      <div className="mb-6">
        <h2 className="text-2xl font-semibold">
          Opportunity Cost Engine
        </h2>

        <p className="text-zinc-400 text-sm mt-2">
          Model financial decisions and FI acceleration
        </p>
      </div>

      <div className="space-y-8">

        {/* Monthly Savings */}

        <div>
          <div className="flex justify-between mb-2">
            <div>Monthly Investing</div>

            <div className="text-emerald-400 font-semibold">
              ${monthlySavings.toLocaleString()}/mo
            </div>
          </div>

          <input
            type="range"
            min="0"
            max="15000"
            step="250"
            value={monthlySavings}
            onChange={(e) =>
              setMonthlySavings(Number(e.target.value))
            }
            className="w-full"
          />
        </div>

        {/* Investment Return */}

        <div>
          <div className="flex justify-between mb-2">
            <div>Expected Investment Return</div>

            <div className="text-emerald-400 font-semibold">
              {investmentReturn}%
            </div>
          </div>

          <input
            type="range"
            min="4"
            max="15"
            step="0.5"
            value={investmentReturn}
            onChange={(e) =>
              setInvestmentReturn(Number(e.target.value))
            }
            className="w-full"
          />
        </div>

        {/* Mortgage Paydown */}

        <div>
          <div className="flex justify-between mb-2">
            <div>Extra Mortgage Payment</div>

            <div className="text-orange-400 font-semibold">
              ${extraMortgagePayment.toLocaleString()}/mo
            </div>
          </div>

          <input
            type="range"
            min="0"
            max="10000"
            step="100"
            value={extraMortgagePayment}
            onChange={(e) =>
              setExtraMortgagePayment(
                Number(e.target.value)
              )
            }
            className="w-full"
          />
        </div>

        {/* FI Projection */}

        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6">

          <div className="text-zinc-400 text-sm">
            Projected FI Timeline
          </div>

          <div className="text-5xl font-bold mt-4">
            {projectedYearsToFI} Years
          </div>

          <div className="text-emerald-400 mt-4">
            Estimated portfolio value:
          </div>

          <div className="text-3xl font-bold mt-2">
            ${projectedPortfolio.toLocaleString()}
          </div>

        </div>

      </div>

    </div>
  )
}