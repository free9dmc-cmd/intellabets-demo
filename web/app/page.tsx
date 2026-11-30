import DevigCalculator from "../components/DevigCalculator"
export default function DevigCalculatorPage() {
  return (
    <div className="max-w-3xl mx-auto py-10 space-y-10 text-gray-300 text-sm leading-relaxed">
      <div>
        <h1 className="text-3xl font-black text-white mb-2">No-Vig Calculator</h1>
        <p className="text-gray-500">
          Enter one sportsbook&apos;s prices for every outcome of a market. The calculator shows how much margin the
          book has built in, and what each price would be with that margin removed.
        </p>
      </div>

      <DevigCalculator />
      <p>Illustrative prices. Calculations run locally.</p>

</div>
  )
}
