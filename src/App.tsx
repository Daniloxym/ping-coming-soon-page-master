import { FaFacebookF } from 'react-icons/fa';
import { FaTwitter } from 'react-icons/fa';
import { RiInstagramFill } from 'react-icons/ri';
import { useState } from 'react';
import { isEmail } from 'validator';

function App() {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');

  const handleEmail = () => {
    if (!isEmail(input)) setError('Please provide a valid email address');
    else setError('');
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    setError('');
  };

  return (
    <>
      <main className='flex flex-col h-screen py-20 px-6 md:px-10 items-center max-w-178 mx-auto'>
        <header className='flex flex-col items-center gap-4 mb-10'>
          <h1 className='text-blue-950 text-center text-2xl font-bold md:text-3xl'>PING</h1>

          <h2 className='text-gray-400 text-xl md:text-5xl'>
            We are launching <span className='text-blue-950 font-bold'>soon!</span>
          </h2>
          <span className='text-sm md:text-xl'>Subscribe and get notified</span>
        </header>
        <div className='flex flex-col gap-2 w-full md:flex-row md:gap-4 md:justify-center md:w-ful items-center'>
          <div className='flex flex-col gap-2 md:flex-1'>
            <input
              placeholder='Your email address'
              type='email'
              className={`' outline-none  rounded-[28px] py-2 md:py-4 px-4 border border-gray-300 text-blue-200' ${error ? 'border-red-500' : ''}`}
              value={input}
              onChange={(e) => handleInput(e)}
            />
            {error && (
              <span className='md:text-start md:ml-8 text-center md:text-sm text-xs mb-2 text-red-500'>
                {error}
              </span>
            )}
          </div>
          <button
            onClick={handleEmail}
            className='bg-blue-500 md:py-4 text-white py-2 rounded-[28px] md:min-w-50 self-start cursor-pointer hover:bg-blue-600 transition-colors'>
            Notify Me
          </button>
        </div>
        <div className='w-full mt-15'>
          <img src='/images/illustration-dashboard.png' alt='Dashboard Illustration' />
        </div>{' '}
        <footer className='mt-auto flex flex-col items-center gap-4'>
          {' '}
          <div className='flex gap-4 mt-10 items-center'>
            {' '}
            <a href='#' aria-label='facebook' className='p-2 border-blue-500 border rounded-full cursor-pointer hover:bg-blue-500 transition-colors group'>
              {' '}
              <FaFacebookF className='text-blue-500 group-hover:text-white' />{' '}
            </a>{' '}
            <a href='#' aria-label='twitter' className='p-2 border-blue-500 border rounded-full cursor-pointer hover:bg-blue-500 transition-colors group'>
              {' '}
              <FaTwitter className='text-blue-500 group-hover:text-white' />
            </a>
            <a href='#' aria-label='instagram' className='p-2 border-blue-500 border rounded-full cursor-pointer hover:bg-blue-500 transition-colors group'>
              <RiInstagramFill className='text-blue-500 group-hover:text-white' />
            </a>
          </div>
          <span className='text-center text-gray-400 text-xs md:text-sm lg:text-md '>
            Copyright Ping. All rights reserved.
          </span>
        </footer>
      </main>
    </>
  );
}

export default App;
