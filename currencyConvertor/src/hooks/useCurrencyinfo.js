import {useEffect, useState} from "react"

//A custom hook is just a normal function that uses React hooks inside it

function useCurrencyInfo(currency) {
   const [data, setData] = useState({})
   useEffect(() => {

      // fetch hits the API with whatever currency is passed
  // example: if currency = "usd" → fetches USD exchange rates
      fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
     .then((res) => res.json())
     .then((res) => setData(res[currency] || {}))
   }, [currency])
   return data
}

export default useCurrencyInfo; //Makes the function available outside this file