"use client";

import { useState, useRef, DragEvent, ChangeEvent } from "react";
import Link from "next/link";
import ResultsPanel from "@/components/ResultsPanel";
import { PhotoResult } from "@/types/photo";

export default function ToolPage() {
  const [photos, setPhotos] = useState<{ name: string; dataUrl: string }[]>([]);
  const [results, setResults] = useState<PhotoResult[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [studentCount, setStudentCount] = useState("");
  const [selectCount, setSelectCount] = useState("20");
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const readFiles = (files: FileList | File[]) => {
    const imageFiles = Array.from(files).filter((f) =>
      f.type.startsWith("image/")
    );
    const readers = imageFiles.map(
      (file) =>
        new Promise<{ name: string; dataUrl: string }>((resolve) => {
          const reader = new FileReader();
          reader.onload = () =>
            resolve({ name: file.name, dataUrl: reader.result as string });
          reader.readAsDataURL(file);
        })
    );
    Promise.all(readers).then((items) =>
      setPhotos((prev) => [...prev, ...items])
    );
  };

  const onFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) readFiles(e.target.files);
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files) readFiles(e.dataTransfer.files);
  };

  const analyze = async () => {
    if (photos.length === 0) return;
    setAnalyzing(true);
    setError("");
    setResults([]);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          photos: photos.map((p) => ({ name: p.name, dataUrl: p.dataUrl })),
          studentCount: parseInt(studentCount) || 0,
          selectCount: parseInt(selectCount) || 20,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Analysis failed");

      setResults(
        data.results.map((r: PhotoResult) => ({
          ...r,
          dataUrl: photos.find((p) => p.name === r.name)?.dataUrl || "",
        }))
      );
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setAnalyzing(false);
    }
  };

  const downloadSelected = () => {
    results
      .filter((r) => r.selected)
      .forEach((photo) => {
        const a = document.createElement("a");
        a.href = photo.dataUrl;
        a.download = `selected_${photo.name}`;
        a.click();
      });
  };

  const selectedCount = results.filter((r) => r.selected).length;

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Nav */}
      <nav className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold text-gray-900 text-lg">
          PhotoPickAI
        </Link>
        <Link href="/" className="text-sm text-gray-500 hover:text-gray-700">
          ← Back to home
        </Link>
      </nav>

      <div className="max-w-6xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Camp Photo Picker</h1>
          <p className="text-gray-500 mt-1">
            Upload your camp photos — AI scores each one and selects the best balanced set.
          </p>
        </div>

        {/* Drop zone */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          onClick={() => inputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors ${
            dragging
              ? "border-blue-500 bg-blue-50"
              : "border-gray-300 bg-white hover:border-blue-400 hover:bg-blue-50/30"
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={onFileChange}
          />
          <div className="text-5xl mb-3">🖼️</div>
          <p className="text-gray-700 font-medium text-lg">
            {dragging ? "Drop photos here!" : "Drag & drop photos, or click to select"}
          </p>
          <p className="text-gray-400 text-sm mt-1">JPG, PNG, WEBP supported</p>
        </div>

        {/* Settings & action bar */}
        {photos.length > 0 && (
          <div className="mt-5 bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex flex-wrap gap-4 items-end">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Total students
                </label>
                <input
                  type="number"
                  value={studentCount}
                  onChange={(e) => setStudentCount(e.target.value)}
                  placeholder="e.g. 30"
                  className="border border-gray-300 rounded-lg px-3 py-2 w-32 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Photos to select
                </label>
                <input
                  type="number"
                  value={selectCount}
                  onChange={(e) => setSelectCount(e.target.value)}
                  placeholder="e.g. 20"
                  className="border border-gray-300 rounded-lg px-3 py-2 w-32 text-sm"
                />
              </div>
              <div className="flex gap-3 ml-auto">
                <button
                  onClick={() => { setPhotos([]); setResults([]); setError(""); }}
                  className="border border-gray-300 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm"
                >
                  Clear all
                </button>
                <button
                  onClick={analyze}
                  disabled={analyzing}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                >
                  {analyzing ? `Analyzing ${photos.length} photos…` : `Analyze ${photos.length} Photos`}
                </button>
              </div>
            </div>
            {error && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                ⚠️ {error}
              </div>
            )}
          </div>
        )}

        {/* Thumbnail preview */}
        {photos.length > 0 && results.length === 0 && !analyzing && (
          <div className="mt-6">
            <p className="text-sm text-gray-500 mb-3">{photos.length} photos loaded</p>
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
              {photos.map((p) => (
                <div key={p.name} className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.dataUrl} alt={p.name} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Spinner */}
        {analyzing && (
          <div className="mt-10 text-center py-16">
            <div className="inline-block w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-gray-600 font-medium">AI is scoring your photos…</p>
            <p className="text-gray-400 text-sm mt-1">Checking faces, smiles, and image quality</p>
          </div>
        )}

        {/* Results */}
        {results.length > 0 && (
          <ResultsPanel
            results={results}
            selectedCount={selectedCount}
            onDownload={downloadSelected}
          />
        )}
      </div>
    </main>
  );
}
