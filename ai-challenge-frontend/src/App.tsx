import { useState } from 'react'
import FileUpload from './components/FileUpload'
import Chat from './components/Chat'
import type { Message } from './types'

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [messages, setMessages] = useState<Message[]>([])
  console.log(messages)
  const sendMessageToBackend = async (message: string): Promise<string> => {
    try {
      const response = await fetch(`${API_URL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input: message }),
      });
      if (!response.ok) {
        throw new Error('Error en la respuesta del servidor: ' + response.statusText);
      }
      const data = await response.json();
      console.log('Respuesta backend:', data);
      return data.answer as string; 
    } catch (error) {
      console.error('Error al enviar al backend:', error);
      return 'Error: no se pudo obtener respuesta.';
    }
  };

  const handleNewMessage = async (message: string) => {
    setMessages((prev) => [...prev, { sender: 'user', text: message }])
    const reply = await sendMessageToBackend(message)
    setMessages((prev) => [...prev, { sender: 'assistant', text: reply }])
  }

  const handleFileUpload = async (fileContent: string): Promise<void> => {
    setMessages(prev => [...prev, { sender: 'user', text: fileContent }]);
    const reply = await sendMessageToBackend(fileContent);
    setMessages(prev => [...prev, { sender: 'assistant', text: reply }]);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-black">
      <h1 className='font-bold text-3xl m-5 text-blue-500'>Chat Assistant</h1>
      <div className='flex flex-col justify-between w-1/3 border rounded-lg shadow-md m-5 bg-white'>
        <FileUpload onFileUpload={handleFileUpload} />
        <Chat messages={messages} onNewMessage={handleNewMessage} />
      </div>
    </div>
  )
}

export default App