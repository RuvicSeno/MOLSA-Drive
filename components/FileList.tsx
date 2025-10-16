
import React from 'react';
import { StoredFile } from '../types';
import FileItem from './FileItem';

interface FileListProps {
  files: StoredFile[];
  onRemoveFile: (id: string) => void;
}

const FileList: React.FC<FileListProps> = ({ files, onRemoveFile }) => {
  if (files.length === 0) {
    return (
      <div className="text-center py-10 px-6 bg-slate-800/50 rounded-lg">
        <p className="text-slate-400">No files uploaded yet. Drop some files above to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
        <h2 className="text-2xl font-semibold text-slate-200 pb-2 border-b border-slate-700 mb-4">Uploaded Files</h2>
        {files.map(storedFile => (
            <FileItem key={storedFile.id} storedFile={storedFile} onRemove={onRemoveFile} />
        ))}
    </div>
  );
};

export default FileList;
