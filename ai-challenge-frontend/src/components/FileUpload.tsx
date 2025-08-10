import React, { useState } from 'react'

interface FileUploadProps {
  onFileUpload: (fileContent: string) => void;
}

function FileUpload({ onFileUpload }: FileUploadProps) {
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0] || null;
    setFile(selectedFile);
  };

  const handleUpload = () => {
    if (!file) {
      console.log('No file selected');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result;
      if (typeof content === 'string') {
        console.log('File content:', content);
        onFileUpload(content);
      }
    };

    reader.onerror = () => {
      console.error('Error leyendo el archivo');
    };

    reader.readAsText(file);
  };

  return (
    <div className='flex flex-row w-full p-4 border rounded-lg bg-white justify-between items-center'>
      <input className='bg-white' type="file" accept=".txt, .csv" onChange={handleFileChange} />
      <button 
        className='bg-blue-500 text-white rounded p-2 ml-2 font-bold'
        onClick={handleUpload}>Subir</button>
    </div>
  );
}

export default FileUpload;
