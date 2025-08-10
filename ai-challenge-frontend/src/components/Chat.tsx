import React, { useState } from 'react';
import type { Message } from '../types';

interface ChatProps {
  messages: Message[];
  onNewMessage: (message: string) => void;
}

const Chat: React.FC<ChatProps> = ({ messages, onNewMessage }) => {
  const [input, setInput] = useState<string>('');

  const handleSendMessage = () => {
    if (input.trim()) {
      onNewMessage(input.trim());
      setInput('');
    }
  }

  return (
    <div className="flex flex-col w-full p-4 gap-5 border rounded-lg bg-white">
      <div className="overflow-y-auto max-h-96">
        {messages.map((msg, index) => (
          <div key={index} className={`my-2 p-2 rounded-lg w-fit  ${msg.sender === 'user' ? 'bg-blue-500 text-white' : 'bg-zinc-300'}`}>
            {msg.text}
          </div>
        ))}
      </div>
      <div className="flex flex-row justify-between w-full">
        <input
          type="text"
          className="rounded p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe tu mensaje..."
        />
        <button
          className='bg-blue-500 text-white rounded p-2 ml-2 font-bold'
          onClick={handleSendMessage}>Enviar</button>
      </div>
    </div>
  );
}

export default Chat;