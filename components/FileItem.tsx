
import React from 'react';
import { StoredFile } from '../types';
import { formatFileSize } from '../utils/formatFileSize';
import FileIcon from './icons/FileIcon';

interface FileItemProps {
  storedFile: StoredFile;
  onRemove: (id: string) => void;
}

const FileItem: React.FC<FileItemProps> = ({ storedFile, onRemove }) => {
  const { id, file, previewUrl } = storedFile;

  const handleDownload = () => {
    const url = URL.createObjectURL(file);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex items-center p-3 bg-slate-800 rounded-lg shadow-md transition-all hover:bg-slate-700/50 hover:shadow-lg">
      <div className="flex-shrink-0 w-16 h-16 flex items-center justify-center bg-slate-700 rounded-md mr-4">
        {previewUrl ? (
          <img src={previewUrl} alt={file.name} className="w-full h-full object-cover rounded-md" />
        ) : (
          <FileIcon mimeType={file.type} />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-100 truncate">{file.name}</p>
        <p className="text-xs text-slate-400">{formatFileSize(file.size)} - <span className="italic">{file.type || 'unknown type'}</span></p>
      </div>
      <div className="flex items-center ml-4 space-x-2">
        <button
          onClick={handleDownload}
          title="Download file"
          className="p-2 text-slate-400 hover:text-indigo-400 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-indigo-500 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
        <button
          onClick={() => onRemove(id)}
          title="Remove file"
          className="p-2 text-slate-400 hover:text-red-500 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-red-500 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default FileItem;
