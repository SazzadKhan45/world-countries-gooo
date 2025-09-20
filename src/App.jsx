
import { Suspense } from 'react';
import './App.css'
import Countries from './Components/Coutrries/Countries';

const fatchCountriesData = async () => {
  const res = await fetch('https://openapi.programming-hero.com/api/all');

  const data = res.json();
  return data;

};

// https://openapi.programming-hero.com/api/all
// https://openapi.programming-hero.com/api/alpha/116
// https://openapi.programming-hero.com/api/lang/english
// https://openapi.programming-hero.com/api/name/bangladesh

function App() {

const countriesDataLoad = fatchCountriesData();
  return (
    <>
      <Suspense fallback={<p className='text-2xl font-medium text-center mt-6'>Data Loading....</p>}>
        <Countries countriesDataLoad={countriesDataLoad}></Countries>
      </Suspense>
    </>
  )
}

export default App
