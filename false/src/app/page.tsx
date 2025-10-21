"use client";

export default function Home() {
  const handleDownload = (format: 'xlsx' | 'csv') => {
    window.location.href = `/api/download?format=${format}`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-10">
      <div className="max-w-2xl w-full bg-white dark:bg-black/20 rounded-xl border border-gray-200 dark:border-gray-700 p-8 space-y-6 text-center">
        <h1 className="text-2xl font-semibold">Travel Agencies - Mumbai & Gurgaon</h1>
        <p className="text-gray-600 dark:text-gray-300">
          Generate a spreadsheet with AgencyCity, Address, Phone Numbers, Emails, Website, and Visa/eVisa support.
        </p>
        <div className="flex items-center justify-center gap-4">
          <button onClick={() => handleDownload('xlsx')} className="px-5 py-2 rounded-lg bg-black text-white dark:bg-white dark:text-black">
            Download XLSX
          </button>
          <button onClick={() => handleDownload('csv')} className="px-5 py-2 rounded-lg border">
            Download CSV
          </button>
        </div>
        <p className="text-xs text-gray-500">This may take ~30-60 seconds while data is aggregated and verified.</p>
      </div>
    </div>
  );
}
