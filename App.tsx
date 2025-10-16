
import React, { useState, useCallback } from 'react';
import { StoredFile } from './types';
import FileUpload from './components/FileUpload';
import FileList from './components/FileList';

function App() {
  const [storedFiles, setStoredFiles] = useState<StoredFile[]>([]);

  const handleFilesAdded = useCallback((files: File[]) => {
    const newFiles: StoredFile[] = files.map(file => {
      const isImage = file.type.startsWith('image/');
      return {
        id: `${file.name}-${file.lastModified}-${file.size}`,
        file: file,
        previewUrl: isImage ? URL.createObjectURL(file) : undefined
      };
    });
    setStoredFiles(prev => [...prev, ...newFiles]);
  }, []);

  const handleRemoveFile = useCallback((id: string) => {
     setStoredFiles(prevFiles => {
      const fileToRemove = prevFiles.find(f => f.id === id);
      if (fileToRemove && fileToRemove.previewUrl) {
        URL.revokeObjectURL(fileToRemove.previewUrl);
      }
      return prevFiles.filter(f => f.id !== id);
    });
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center p-4 sm:p-8 font-sans">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2">Local File Vault</h1>
          <p className="text-lg text-slate-400">Upload files to store them in your browser session.</p>
        </header>
        
        <main>
          <FileUpload onFilesAdded={handleFilesAdded} />
          <FileList files={storedFiles} onRemoveFile={handleRemoveFile} />
        </main>

        <footer className="text-center mt-12 text-slate-500 text-sm">
            <p>Files are stored temporarily in your browser and will be cleared when you close the tab.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
