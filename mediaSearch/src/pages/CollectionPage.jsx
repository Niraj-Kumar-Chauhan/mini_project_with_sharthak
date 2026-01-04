import React from "react";
import { useSelector } from "react-redux";
import CollectionsCard from "../components/CollectionsCard";

function CollectionPage() {
  const collection = useSelector((state) => state.collections.items);

  if (!collection || collection.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white text-2xl">
        No items in your collections yet!
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h2 className="text-3xl font-bold text-blue-400 mb-6">My Collections</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {collection.map((item) => (
          <CollectionsCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export default CollectionPage;
