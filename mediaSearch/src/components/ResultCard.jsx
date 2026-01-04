import React from "react";
import { useDispatch } from "react-redux";
import { addToCollections, addToToast } from "../redux/features/collectionSlice";

function ResultCard({ item }) {
  const dispatch = useDispatch();

  const addCollection = (item) => {
    dispatch(addToCollections(item));
    dispatch(addToToast());
  };

  return (
    <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
      <a
        href={item.url}
        target="_blank"
        className="block relative w-full h-64 overflow-hidden rounded-t-2xl"
      >
        {item.type === "photo" && (
          <img
            src={item.src}
            alt={item.title}
            className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
          />
        )}
        {item.type === "video" && (
          <video
            src={item.src}
            autoPlay
            loop
            muted
            className="w-full h-full object-cover rounded-t-2xl"
          />
        )}
        {item.type === "gif" && (
          <img
            src={item.src}
            alt={item.title}
            className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
          />
        )}
      </a>
      <div className="p-4 flex flex-col gap-3">
        <h2 className="text-gray-800 font-semibold text-lg truncate">{item.title}</h2>
        <button
          onClick={() => addCollection(item)}
          className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 active:scale-95 transition-all duration-150"
        >
          Save
        </button>
      </div>
    </div>
  );
}

export default ResultCard;
