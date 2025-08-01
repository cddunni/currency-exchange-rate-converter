import { useEffect, useMemo, useState } from "react";
import "./App.css";
import { exchangeRateApi, currencyTypes } from "./constants";

type ExchangeRateType = {
  'USD': number;
  'GBP': number;
  'JPY': number;
};

function App() {
  const [loading, setLoading] = useState(false);
  const [amount, setAmount] = useState(1);
  const [currency, setCurrency] = useState("USD");
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(Number(e.target.value));
  };
  const [exchangeRates, setExchangeRates] = useState<ExchangeRateType | null>(
    null
  );
  const [allExchangeRates, setAllExchangeRates] = useState<ExchangeRateType[]>([]);

  const formatCurrency = (value: number, currency: string) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  const fetchRates = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${exchangeRateApi}`);
      const data = await response.json();

      if (response.ok) {
        setExchangeRates(data.exchangeRates);
        setAllExchangeRates((prev) => {
          const newRates = [...prev, data.exchangeRates]
          return newRates.slice(-2);
        });
      } else {
        setExchangeRates(null);
        throw new Error("Failed to fetch exchange rates");
      }
      setLoading(false);
    } catch (error) {
      setExchangeRates(null);
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    const handler = setInterval(() => {
      fetchRates();
    }, 10000);

    return () => clearInterval(handler);
  }, []);

  const newCurrencyAmount = exchangeRates
    ? exchangeRates?.[currency as keyof ExchangeRateType] * amount
    : 0;

    const exchangeRateDifference = useMemo((): number => {
      if (allExchangeRates.length < 2) return 0;
    
      const previousRate = allExchangeRates[0][currency as keyof ExchangeRateType];
      const currentRate = allExchangeRates[1][currency as keyof ExchangeRateType];
    
      return Number((currentRate - previousRate).toFixed(2));
    }, [allExchangeRates, currency]);
    

  return (
    <div>
      <div className="flex space-x-2">
        <input
          id="currency"
          name="currency"
          placeholder="Enter amount"
          value={amount}
          className="p-4 border border-gray-400 outline-0 rounded-md"
          type="number"
          disabled={loading}
          onChange={handleChange}
        />
        <select
          value={currency}
          className="border border-gray-400 outline-0 rounded-md min-w-40 p-4"
          onChange={(e) => setCurrency(e.target.value)}
          disabled={loading}
        >
          {currencyTypes.map((rate: string) => (
            <option key={rate} value={rate}>
              {rate}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-6 flex space-x-4 items-center justify-center">
        <p>{loading ? "Loading..." : `${newCurrencyAmount ? formatCurrency(newCurrencyAmount, currency) : '-'}`}</p>
        <p className="font-semibold">NGN</p>
        <div>
            <p  className={
              exchangeRateDifference >= 0
                ? "text-green-600"
                : "text-red-600"
            }>
                {exchangeRateDifference >= 0 ? '+' : '-'}{formatCurrency(Math.abs(exchangeRateDifference), currency)}
            </p>
        </div>
      </div>
    </div>
  );
}

export default App;
