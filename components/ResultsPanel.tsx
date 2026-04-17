"use client";

import { PhotoResult } from "@/types/photo";

interface Props {
  results: PhotoResult[];
  selectedCount: number;
  onDownload: () => void;
}

function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 8 ? "bg-green-100 text-green-800" :
    score >= 6 ? "bg-yellow-100 text-yellow-800" :
    "bg-red-100 text-red-700";
  return (
    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${color}`}>
      {score.toFixed(1)}
    </span>
  );
}

export default function ResultsPanel({ results, selectedCount, onDownload }: Props) {
  const selected = results.filter((r) => r.selected);
  const rejected = results.filter((r) => !r.selected);

  return (
    <div className="mt-8 space-y-8">
      {/* Summary bar */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-5 flex items-center justify-between">
        <div>
          <p className="font-semibold text-green-900 text-lg">
            ✅ {selectedCount} photos selected out of {results.length}
          </p>
          <p className="text-green-700 text-sm mt-0.5">
            AI picked the best quality, most balanced set
          </p>
        </div>
        <button
          onClick={onDownload}
          className="bg-green-700 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-green-800 text-sm"
        >
          ⬇ Download Selected ({selectedCount})
        </button>
      </div>

      {/* Selected photos */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-3">
          ✅ Selected Photos ({selected.length})
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {selected.map((photo) => (
            <PhotoCard key={photo.name} photo={photo} />
          ))}
        </div>
      </div>

      {/* Rejected photos */}
      {rejected.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-500 mb-3">
            ❌ Not Selected ({rejected.length})
          </h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2 opacity-60">
            {rejected.map((photo) => (
              <PhotoCard key={photo.name} photo={photo} small />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function PhotoCard({ photo, small }: { photo: PhotoResult; small?: boolean }) {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100">
      <div className={`${small ? "aspect-square" : "aspect-[4/3]"} overflow-hidden bg-gray-100`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo.dataUrl}
          alt={photo.name}
          className="w-full h-full object-cover"
        />
      </div>
      {!small && (
        <div className="p-2">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-gray-500 truncate max-w-[70%]">{photo.name}</span>
            <ScoreBadge score={photo.score} />
          </div>
          <div className="flex gap-1 text-xs text-gray-400 flex-wrap">
            <span>😊 {photo.smileQuality}/10</span>
            <span>·</span>
            <span>👤 {photo.faceCount}</span>
            <span>·</span>
            <span>🔍 {photo.sharpness}/10</span>
          </div>
          {photo.notes && (
            <p className="text-xs text-gray-400 mt-1 line-clamp-2">{photo.notes}</p>
          )}
        </div>
      )}
    </div>
  );
}
