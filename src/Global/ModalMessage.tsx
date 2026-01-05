import React, { FC } from 'react'

interface msgProps{
  message: string;
  onClose: ()=> void
}


const ModalMessage: FC<msgProps> = ({message, onClose}) => {
  return (
    <div className='flex justify-center items-center fixed inset-0 bg-black bg-opacity-50 z-50 pointer-events-auto
'>
        <div className="bg-white rounded-lg shadow-lg p-6 w-[350px] text-center">
        <h2 className="text-lg font-bold mb-4 text-red-600">Error</h2>
        <p className="mb-6">{message}</p>

        <button
          onClick={onClose}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Close
        </button>
      </div>
    </div>
  )
}

export default ModalMessage