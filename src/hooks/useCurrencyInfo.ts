import { useEffect, useState } from 'react';

const useCurrencyInfo = (currency: string) => {
	const [data, setData] = useState<Record<string, number>>({});

	useEffect(() => {
		if (!currency) return;
		fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
			.then((res) => res.json())
			.then((res) => {
				setData(res[currency] || {});
			})
			.catch(() => setData({}));
	}, [currency]);

	return data;
};

export default useCurrencyInfo;
