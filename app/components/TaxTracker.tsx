type TaxVoucher = {
  name: string
  amount: string
  dueDate: string
}

type TaxTrackerProps = {
  vouchers: TaxVoucher[]
}

function calculateDaysRemaining(
  dueDate: string
) {
  const today = new Date()

  const due = new Date(dueDate)

  const difference =
    due.getTime() - today.getTime()

  return Math.max(
    0,
    Math.ceil(
      difference / (1000 * 60 * 60 * 24)
    )
  )
}

export default function TaxTracker({
  vouchers,
}: TaxTrackerProps) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-semibold">
          Estimated Tax Tracker
        </h2>

        <div className="mt-4 bg-zinc-950 border border-zinc-800 rounded-2xl p-4">

          <div className="text-zinc-500 text-sm uppercase tracking-wide">
            Mailing Address
          </div>

          <div className="mt-3 text-sm text-zinc-300 leading-6">
            INTERNAL REVENUE SERVICE
            <br />
            P.O. BOX 1300
            <br />
            CHARLOTTE, NC 28201-1300
          </div>

        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

        {vouchers.map((voucher) => {
          const daysRemaining =
            calculateDaysRemaining(
              voucher.dueDate
            )

          return (
            <div
              key={voucher.name}
              className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5"
            >
              <div className="text-sm text-zinc-500">
                {voucher.name}
              </div>

              <div className="text-3xl font-bold mt-3">
                {voucher.amount}
              </div>

              <div className="text-emerald-400 mt-4 text-4xl font-bold">
                {daysRemaining} Days
              </div>

              <div className="mt-4 text-sm text-zinc-400">
                Due {voucher.dueDate}
              </div>

            </div>
          )
        })}

      </div>

    </div>
  )
}