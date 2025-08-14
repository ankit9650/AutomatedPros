import React from 'react'

function SkeletonCard() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 animate-pulse">
      <div className="w-full aspect-square bg-gray-200 dark:bg-gray-700 rounded-lg" />
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mt-3" />
      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded mt-2 w-1/2" />
      <div className="flex gap-2 mt-3">
        <div className="h-8 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
        <div className="h-8 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
      </div>
    </div>
  );
}

export default SkeletonCard
