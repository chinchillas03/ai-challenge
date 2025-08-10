export type Message = {
  sender: 'user' | 'assistant'
  text: string
}

export interface FileUploadProps {
  onFileUpload: (file: File) => void;
}