import { useState } from 'react';
import type { ChangeEvent } from 'react';

const ReportUploader = () => {
  const [fileName, setFileName] = useState('');

  return (
    <div className="card p-5 space-y-3">
      <div>
        <p className="text-sm text-slate-500">Health Reports</p>
        <p className="text-lg font-semibold">Upload new report</p>
      </div>
      <label className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center cursor-pointer">
        <input
          type="file"
          className="hidden"
          onChange={(e: ChangeEvent<HTMLInputElement>) => setFileName(e.target.files?.[0]?.name || '')}
        />
        <p className="font-medium text-slate-700">Drag & drop or click to upload</p>
        {fileName && <p className="text-sm text-emerald-600 mt-2">Selected: {fileName}</p>}
      </label>
      <button className="btn-secondary w-full">Send to doctor</button>
    </div>
  );
};

export default ReportUploader;

