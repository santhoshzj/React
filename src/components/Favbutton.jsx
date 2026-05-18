import React from 'react'

function Favbutton({ isFavorite, onToggle, meal }) {
  return (
    <button
      onClick={() => onToggle(meal)}
      className='cursor-pointer absolute top-2 right-2 bg-white/80 text-black rounded-full p-2 z-10 py-1 px-2'
    >
      {isFavorite ? '❤️' : '♡'}
    </button>
  )
}

export default Favbutton;
