import React, { useState } from "react";

const Notes = () => {
  const [newNote, setNewNote] = useState("");
  const [existingNotes, setExistingNotes] = useState([
    "Initial contact via website form - very interested in collaboration",
    "Scheduled follow-up calls",
    "Mentioned working on full album release",
    "hello omg",
    "Sent demo track \"Summer Vibes\" - high quality production"
  ]);

  const handleAddNote = () => {
    if (newNote.trim()) {
      // Add new note to the beginning of the array
      setExistingNotes(prevNotes => [newNote.trim(), ...prevNotes]);
      setNewNote("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAddNote();
    }
  };

  return (
    <div className="bg-[#191d23] w-full p-4 sm:p-6 md:p-8 lg:px-12">
      <div className="bg-black rounded-lg p-4 sm:p-5 md:p-6">
        {/* Title */}
        <h2 className="text-white font-poppins text-[0.9rem] sm:text-[1rem] mb-3 sm:mb-4">Notes</h2>
        
        {/* Existing Notes */}
        <div className="flex flex-wrap gap-2 sm:gap-3 mb-3 sm:mb-4 md:mb-5 lg:mb-6">
          {existingNotes.map((note, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-lg px-2 sm:px-3 md:px-4 py-2 sm:py-3 inline-block max-w-full"
            >
              <p className="text-[#B8C0CC] text-[0.8rem] sm:text-[0.875rem] font-poppins break-words">
                {note}
              </p>
            </div>
          ))}
        </div>
        
        {/* Add Note Input */}
        <div className="mb-3 sm:mb-4 md:mb-5">
          <textarea
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Add Note"
            className="w-full bg-gray-800 rounded-lg px-3 sm:px-4 py-3 sm:py-4 text-white text-[0.9rem] sm:text-[1rem] resize-none focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-opacity-50 min-h-[70px] sm:min-h-[80px] md:min-h-[100px]"
            rows={3}
          />
        </div>
        
        {/* Add Note Button */}
        <div className="flex justify-end">
          <button
            onClick={handleAddNote}
            className="bg-yellow-400 font-poppins text-[0.7rem] sm:text-[0.7306rem] hover:bg-yellow-500 text-black font-medium px-3 sm:px-4 md:px-6 py-2 sm:py-3 rounded-lg text-xs sm:text-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-opacity-50"
          >
            Add Note
          </button>
        </div>
      </div>
    </div>
  );
};

export default Notes;
