import React, { useState } from 'react';
import { 
  X, 
  Upload, 
  Download, 
  FileSpreadsheet, 
  FileJson, 
  Check, 
  AlertCircle,
  FileCode,
  Sparkles
} from 'lucide-react';
import { 
  exportToCSV, 
  exportToJSON, 
  downloadSampleCSV, 
  parseCSVText 
} from '../services/exportImportService';

export default function ImportExportModal({
  contacts,
  onClose,
  onImportContacts
}) {
  const [activeTab, setActiveTab] = useState('export'); // 'export' or 'import'
  const [importFile, setImportFile] = useState(null);
  const [parsedPreview, setParsedPreview] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImportFile(file);
    setErrorMsg('');
    setSuccessMsg('');

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const text = evt.target.result;
        if (file.name.endsWith('.json')) {
          const parsed = JSON.parse(text);
          if (Array.isArray(parsed)) {
            setParsedPreview(parsed);
          } else {
            setErrorMsg('Invalid JSON format: expected an array of contact objects.');
          }
        } else {
          // Parse CSV
          const parsed = parseCSVText(text);
          setParsedPreview(parsed);
        }
      } catch (err) {
        setErrorMsg('Error reading file. Please check file format.');
      }
    };
    reader.readAsText(file);
  };

  const handleConfirmImport = () => {
    if (parsedPreview.length === 0) {
      setErrorMsg('No valid contact records parsed to import.');
      return;
    }

    onImportContacts(parsedPreview);
    setSuccessMsg(`Successfully imported ${parsedPreview.length} contacts!`);
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-xl glass-panel rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-900/60">
          <div className="flex items-center gap-2">
            <Download className="w-5 h-5 text-emerald-400" />
            <h3 className="font-extrabold text-white text-lg">Import & Export Contacts Data</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-slate-800 px-5 pt-3 bg-slate-900/40">
          <button
            onClick={() => setActiveTab('export')}
            className={`px-4 py-2 text-xs font-bold border-b-2 transition flex items-center gap-2 ${
              activeTab === 'export'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Download className="w-4 h-4" /> Export Contacts ({contacts.length})
          </button>
          <button
            onClick={() => setActiveTab('import')}
            className={`px-4 py-2 text-xs font-bold border-b-2 transition flex items-center gap-2 ${
              activeTab === 'import'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Upload className="w-4 h-4" /> Import CSV / JSON File
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          
          {activeTab === 'export' ? (
            <div className="space-y-4">
              <p className="text-xs text-slate-300">
                Backup all your <strong className="text-white">{contacts.length} saved contacts</strong> into portable formats for Excel, Google Contacts, or CRM software.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                
                <div 
                  onClick={() => exportToCSV(contacts)}
                  className="p-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800/80 border border-slate-700/80 cursor-pointer group transition"
                >
                  <FileSpreadsheet className="w-8 h-8 text-emerald-400 mb-2 group-hover:scale-110 transition" />
                  <h4 className="font-bold text-white text-sm">Export as CSV</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Best for Microsoft Excel & Google Sheets spreadsheets.</p>
                </div>

                <div 
                  onClick={() => exportToJSON(contacts)}
                  className="p-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800/80 border border-slate-700/80 cursor-pointer group transition"
                >
                  <FileJson className="w-8 h-8 text-indigo-400 mb-2 group-hover:scale-110 transition" />
                  <h4 className="font-bold text-white text-sm">Export as JSON</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Raw structured data for system backups & developers.</p>
                </div>

              </div>

              <div className="p-3 rounded-xl bg-slate-900/40 border border-slate-800 text-xs text-slate-400 flex items-center justify-between">
                <span>Need a standard sample CSV import template?</span>
                <button
                  onClick={downloadSampleCSV}
                  className="text-indigo-400 hover:text-indigo-300 font-bold underline"
                >
                  Download Sample CSV
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              
              {errorMsg && (
                <div className="p-3 rounded-xl bg-rose-500/20 text-rose-300 text-xs font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" /> {errorMsg}
                </div>
              )}

              {successMsg && (
                <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-300 text-xs font-semibold flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0" /> {successMsg}
                </div>
              )}

              {/* Upload Drop Zone */}
              <div className="border-2 border-dashed border-slate-700 hover:border-indigo-500 rounded-2xl p-6 text-center bg-slate-900/50 cursor-pointer relative transition">
                <input
                  type="file"
                  accept=".csv,.json"
                  onChange={handleFileUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
                <Upload className="w-8 h-8 text-indigo-400 mx-auto mb-2" />
                <p className="text-xs font-bold text-white">Click or drag CSV / JSON file to upload</p>
                <p className="text-[11px] text-slate-400 mt-1">Supports standard CSV headers: Name, Email, Phone, Company, Title</p>
              </div>

              {/* Parsed Preview Table */}
              {parsedPreview.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-emerald-400">Parsed Preview ({parsedPreview.length} contacts found)</span>
                  </div>

                  <div className="max-h-40 overflow-y-auto rounded-xl border border-slate-800 bg-slate-950/60 p-2 text-xs divide-y divide-slate-800">
                    {parsedPreview.slice(0, 5).map((c, i) => (
                      <div key={i} className="py-1.5 flex items-center justify-between text-slate-300">
                        <span className="font-semibold text-white">{c.firstName} {c.lastName}</span>
                        <span className="text-slate-400">{c.email || c.phone}</span>
                        <span className="text-[11px] text-indigo-300">{c.company}</span>
                      </div>
                    ))}
                    {parsedPreview.length > 5 && (
                      <p className="text-[10px] text-slate-500 text-center pt-1">+{parsedPreview.length - 5} more records</p>
                    )}
                  </div>

                  <button
                    onClick={handleConfirmImport}
                    className="w-full gradient-btn py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 mt-2"
                  >
                    <Check className="w-4 h-4" /> Import {parsedPreview.length} Contacts to System
                  </button>
                </div>
              )}

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
