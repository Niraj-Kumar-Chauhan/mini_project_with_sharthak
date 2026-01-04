import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTab } from '../redux/features/searchSlice'

function Tabs() {
  const tabs = ['photos', 'videos', 'gif']
  const dispatch = useDispatch()
  const activeTab = useSelector((state) => state.search.activeTab)

  return (
    <div className="flex justify-center gap-6 p-6 bg-gray-900 rounded-2xl shadow-lg mt-6">
      {tabs.map((elem, idx) => (
        <button
          key={idx}
          onClick={() => dispatch(setActiveTab(elem))}
          className={`
            px-6 py-3 rounded-xl uppercase font-medium transition-all duration-200 
            ${activeTab === elem 
              ? 'bg-blue-500 text-white shadow-md' 
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white'}
            active:scale-95 cursor-pointer
          `}
        >
          {elem}
        </button>
      ))}
    </div>
  )
}

export default Tabs
