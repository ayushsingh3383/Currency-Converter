import { useState } from 'react'
import './App.css'
import {InputBox} from './components/index.js'
import useCurrencyInfo from './hooks/useCurrencyInfo'

function App() {
  const[amount,setamount]=useState(0)
  const[convertedamount,setconvertedamount]=useState(0)
  const[from,setfrom]=useState("usd")
  const[to,setto]=useState("inr")

  const CurrencyInfo=useCurrencyInfo(from)  //currencyinfo = data object from hook usecurrencyinfo
  const options=Object.keys(CurrencyInfo)
  const convert=()=>{
    setconvertedamount(amount*CurrencyInfo[to])
  }
  const swap=()=>{
    setfrom(to)
    setto(from)
    setamount(convertedamount)
    setconvertedamount(amount)
  }


  return (
    <div className='w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat' style={{backgroundImage:'url(https://images.pexels.com/photos/6780789/pexels-photo-6780789.jpeg)'}}>
      <div className='w-full'>
        <div className='w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30'>
          <form onSubmit={(e) => {
            e.preventDefault()
            convert()
          }}>
            <div className='w-full mb-1'>
              <InputBox
              label="from"
              amount={amount}
              currencyoption={options}
              oncurrencychange={(currency) => setfrom(currency)}
              onamountchange={(amount) => (setamount(amount))}
              selectedcurrency={from}
              />
            </div>
            <div className='relative w-full h-0.5'>
              <button  className='absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2
            border-white rounded-md bg-blue-600 text-white px-2 py-0.5' onClick={swap}>Swap</button>
            </div>
            <div className='w-full mb-1'>
              <InputBox
              label="to"
              amount={convertedamount}
              currencyoption={options}
              oncurrencychange={(currency) => setto(currency)}
              selectedcurrency={to}
              amountDisabled
              />
              </div>
              <button className='w-full bg-blue-600 text-white px-4 py-3 rounded-lg' type='submit'>
                CONVERT {`${from.toUpperCase()} TO ${to.toUpperCase()}`}
              </button>
            </form>
          </div>
        </div>
    </div>
  )
}

export default App
