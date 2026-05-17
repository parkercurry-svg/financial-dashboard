'use client'
import MetricCard from './components/MetricCard'
import { financialData } from './financialData'
import PropertyCard from './components/PropertyCard'
import TaxTracker from './components/TaxTracker'
import FireAnalysis from './components/FireAnalysis'
import OpportunityCostEngine from './components/OpportunityCostEngine'
import React from 'react'

export default function FinancialDashboardMockup() {
  const netWorth = financialData.netWorth
  const annualBurn = 61000
  const passiveIncome = 8400
  const monthlyFreedom = 700

  const [monthlySavings, setMonthlySavings] = React.useState(3000)
  const [investmentReturn, setInvestmentReturn] = React.useState(8)
  const [extraMortgagePayment, setExtraMortgagePayment] =
    React.useState(0)

  const fireTarget4 = (annualBurn - passiveIncome) / 0.04
  const fireTarget45 = (annualBurn - passiveIncome) / 0.045

  const fiPercent = Math.round((netWorth / fireTarget4) * 100)

  const projectedYearsToFI = Math.max(
    1,
    Math.round(
      11 -
        monthlySavings / 1500 -
        investmentReturn / 10 +
        extraMortgagePayment / 4000
    )
  )

  const projectedFIDate = 2026 + projectedYearsToFI

  const freedomGap = Math.max(0, 5083 - monthlyFreedom)

  

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* HEADER */}

        <div className="flex flex-col xl:flex-row xl:items-start xl:justify-between gap-6">
          <div>
            <h1 className="text-5xl font-bold tracking-tight">
              Financial Command Center
            </h1>

            <p className="text-zinc-400 mt-3 text-lg">
              Personal Wealth & Financial Independence Dashboard
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 min-w-[300px]">
            <div className="text-sm text-zinc-400">
              Financial Independence
            </div>

            <div className="flex items-end justify-between mt-3">
              <div>
                <div className="text-5xl font-bold">
                  {fiPercent}%
                </div>

                <div className="text-sm text-zinc-500 mt-2">
                  Work optional progress
                </div>
              </div>

              <div className="text-right">
                <div className="text-sm text-zinc-500">
                  Freedom Date
                </div>

                <div className="text-xl font-semibold mt-1">
                  {projectedFIDate}
                </div>
              </div>
            </div>

            <div className="w-full bg-zinc-800 rounded-full h-3 mt-5 overflow-hidden">
              <div
                className="bg-emerald-400 h-3 rounded-full"
                style={{ width: `${fiPercent}%` }}
              />
            </div>
          </div>
        </div>


        {/* METRIC CARDS */}

<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5">

  <MetricCard
    title="Monthly Freedom"
    value={`$${monthlyFreedom}`}
    subtitle="Assets cover 14% of monthly life"
  />

  <MetricCard
    title="Net Worth"
    value={`$${(netWorth / 1000000).toFixed(2)}M`}
    subtitle="$1.03M Investments"
  />

  <MetricCard
    title="Annual Burn"
    value="$61,000"
    subtitle="$5,083/mo"
  />

  <MetricCard
    title="Passive Income"
    value="$8,400"
    subtitle="14% FI Coverage"
  />

  <MetricCard
    title="Years Until FI"
    value={`${projectedYearsToFI} Years`}
    subtitle="Based on current pace"
  />

</div>

<div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

  <FireAnalysis
    fireTarget4={fireTarget4}
    fireTarget45={fireTarget45}
    passiveIncome={passiveIncome}
  />

  <OpportunityCostEngine
    monthlySavings={monthlySavings}
    setMonthlySavings={setMonthlySavings}

    investmentReturn={investmentReturn}
    setInvestmentReturn={setInvestmentReturn}

    extraMortgagePayment={extraMortgagePayment}
    setExtraMortgagePayment={setExtraMortgagePayment}

    projectedYearsToFI={projectedYearsToFI}
  />

</div>

        {/* MORTGAGE PAYOFF */}

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold">
              Mortgage Payoff Timeline
            </h2>

            <p className="text-zinc-400 text-sm mt-2">
              Debt reduction progress and payoff forecasting
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

  {financialData.properties.map((property) => (
    <PropertyCard
      key={property.name}
      {...property}
    />
  ))}

</div>
</div>

        <TaxTracker
  vouchers={financialData.taxVouchers}
/>

        {/* REAL ESTATE */}

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold">
              Real Estate Portfolio
            </h2>

            <p className="text-zinc-400 text-sm mt-2">
              Equity, cash flow, and hold analysis
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {financialData.properties.map((property) => (
              <div
                key={property.name}
                className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5"
              >
                <div className="flex justify-between">
                  <div>
                    <div className="text-xl font-semibold">
                      {property.name}
                    </div>

                    <div className="text-zinc-400 text-sm mt-1">
                      {property.status}
                    </div>
                  </div>

                  <div className="bg-zinc-800 rounded-full px-3 py-1 text-sm">
                    {property.cashflow}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div>
                    <div className="text-zinc-500 text-sm">
                      Value
                    </div>

                    <div className="text-2xl font-bold mt-2">
                      {property.value}
                    </div>
                  </div>

                  <div>
                    <div className="text-zinc-500 text-sm">
                      Equity
                    </div>

                    <div className="text-2xl font-bold mt-2">
                      {property.equity}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-6">
                  <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-3">
                    <div className="text-xs text-zinc-500">
                      FIRE Impact
                    </div>

                    <div className="text-sm font-semibold mt-1">
                      {property.fireImpact}
                    </div>
                  </div>

                  <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-3">
                    <div className="text-xs text-zinc-500">
                      Efficiency
                    </div>

                    <div className="text-sm font-semibold mt-1">
                      {property.efficiency}
                    </div>
                  </div>
                </div>

                <button className="mt-5 w-full bg-white text-black py-3 rounded-xl font-medium hover:opacity-90 transition">
                  What If I Sell This?
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
