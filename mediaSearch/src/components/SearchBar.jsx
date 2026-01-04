import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../redux/features/searchSlice'

function SearchBar() {
  const [text, setText] = useState('')
  const dispatch = useDispatch()

  const submitHandle = (e) => {
    e.preventDefault()
    dispatch(setQuery(text))
    setText('')
  }

  return (
    <div className="w-full flex justify-center mt-10">
      <form 
        onSubmit={submitHandle} 
        className="flex w-full max-w-3xl gap-4 p-4 bg-gray-800 rounded-2xl shadow-lg"
      >
        <input 
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
          placeholder="Search anything..."
          className="flex-1 px-5 py-3 rounded-xl border-2 border-gray-700 bg-gray-900 text-white text-lg placeholder-gray-400 outline-none
                     focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition-all duration-200"
        />
        <button 
          type="submit"
          className=" cursor-pointer px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 active:scale-95 shadow-md transition-all duration-150"
        >
          Search
        </button>
      </form>
    </div>
  )
}

export default SearchBar
