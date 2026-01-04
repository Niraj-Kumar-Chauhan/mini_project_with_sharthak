import { useDispatch } from "react-redux";
import { removeToast, removeToCollections } from "../redux/features/collectionSlice";

function CollectionsCard({ item }) {
  const dispatch = useDispatch();

  const removeFromCollections = (item) => {
    dispatch(removeToCollections(item));
    dispatch(removeToast());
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
          onClick={() => removeFromCollections(item)}
          className="px-4 py-2 bg-red-500 text-white font-medium rounded-lg hover:bg-red-600 active:scale-95 transition-all duration-150"
        >
          Remove
        </button>
      </div>
    </div>
  );
}

export default CollectionsCard;
