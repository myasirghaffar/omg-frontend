import React, { useState } from "react";
import CardForMusicReusable from "../../../../components/ui/CardForMusicReusable";
import ReusableFilter from "../../../../components/ui/ReusableFilter";
import { Plus } from "lucide-react";

const MusicCard = () => {
  // State for filters
  const [filters, setFilters] = useState({});
  const [filteredData, setFilteredData] = useState([]);

  const data = [
        {
          id: 1,
          fileName: 'summer_vibes.mp3',
          artistName: 'Nora Sehar',
          fileSize: '4.2 MB',
          date: '2024-01-15',
          duration: '3:24',
          fileFormat: 'MP3'
        },
        {
          id: 2,
          fileName: 'winter_nights.wav',
          artistName: 'John Doe',
          fileSize: '8.7 MB',
          date: '2024-01-20',
          duration: '4:12',
          fileFormat: 'WAV'
        },
        {
          id: 3,
          fileName: 'spring_awakening.flac',
          artistName: 'Jane Smith',
          fileSize: '12.3 MB',
          date: '2024-01-25',
          duration: '5:45',
          fileFormat: 'FLAC'
        },
        {
          id: 4,
          fileName: 'autumn_leaves.mp3',
          artistName: 'Mike Johnson',
          fileSize: '3.8 MB',
          date: '2024-02-01',
          duration: '2:58',
          fileFormat: 'MP3'
        },
        {
          id: 5,
          fileName: 'midnight_serenade.wav',
          artistName: 'Sarah Wilson',
          fileSize: '9.1 MB',
          date: '2024-02-05',
          duration: '4:33',
          fileFormat: 'WAV'
        },
        {
          id: 6,
          fileName: 'sunrise_melody.mp3',
          artistName: 'David Brown',
          fileSize: '5.6 MB',
          date: '2024-02-10',
          duration: '3:17',
          fileFormat: 'MP3'
        },
        {
          id: 7,
          fileName: 'ocean_waves.flac',
          artistName: 'Lisa Garcia',
          fileSize: '11.2 MB',
          date: '2024-02-15',
          duration: '6:22',
          fileFormat: 'FLAC'
        },
        {
          id: 8,
          fileName: 'city_lights.mp3',
          artistName: 'Tom Anderson',
          fileSize: '4.9 MB',
          date: '2024-02-20',
          duration: '3:45',
          fileFormat: 'MP3'
        },
        {
          id: 9,
          fileName: 'mountain_echo.wav',
          artistName: 'Emma Davis',
          fileSize: '7.3 MB',
          date: '2024-02-25',
          duration: '4:08',
          fileFormat: 'WAV'
        }
    ];

  // Extract unique artists from data for dynamic filter options
  const uniqueArtists = [...new Set(data.map(item => item.artistName))];
  
  // Filter configuration using ReusableFilter format
  const filterConfig = [
    {
      key: 'fileFormat',
      label: 'File Format',
      selectedValue: filters.fileFormat || '',
      options: [
        { value: '', label: 'All Formats' },
        { value: 'MP3', label: 'MP3' },
        { value: 'WAV', label: 'WAV' },
        { value: 'FLAC', label: 'FLAC' }
      ]
    },
    {
      key: 'artistName',
      label: 'Artist',
      selectedValue: filters.artistName || '',
      options: [
        { value: '', label: 'All Artists' },
        ...uniqueArtists.map(artist => ({
          value: artist,
          label: artist
        }))
      ]
    }
  ];

  // Filter handler for ReusableFilter component
  const handleFilterChange = (filterKey, value) => {
    const newFilters = { ...filters, [filterKey]: value };
    setFilters(newFilters);
    
    // Apply filters to data
    let filtered = data;
    
    if (newFilters.fileFormat) {
      filtered = filtered.filter(item => item.fileFormat === newFilters.fileFormat);
    }
    
    if (newFilters.artistName) {
      filtered = filtered.filter(item => item.artistName === newFilters.artistName);
    }
    
    setFilteredData(filtered);
  };

  // Add file handler
  const handleAddFile = () => {
    console.log("Add new file");
    // Add your add file logic here
  };

  // Define the missing handlePlay function
  const handlePlay = (data) => {
    console.log("Playing:", data);
    // Add your play logic here
  };

  const handleDownload = (data) => {
    console.log("Downloading:", data);
    // Add your download logic here
  };

  const handleDelete = (data) => {
    console.log("Deleting:", data);
    // Add your delete logic here
  };

  // Use filtered data or original data
  const displayData = filteredData.length > 0 ? filteredData : data;

  return (
    <div className="p-4 sm:p-5 md:p-6 bg-dsecondary rounded-md">
      
      
      {/* Custom Filter Layout using ReusableFilter */}
      <div className="mb-4 sm:mb-5 md:mb-6">
        {/* Mobile: Stack vertically, Desktop: Side by side */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
          {/* Left side - Calendar Integration heading */}
          <div className="flex items-center">
            <h2 className="text-[1.1rem] sm:text-[1.2rem] md:text-[1.25rem] font-normal font-poppins text-white">
              Calendar Integration
            </h2>
          </div>
          
          {/* Right side - ReusableFilter component */}
          <div className="flex items-center w-full sm:w-auto">
            <ReusableFilter
              filters={filterConfig}
              onFilterChange={handleFilterChange}
              className="flex items-center gap-2 w-full sm:w-auto"
            />
          </div>
        </div>
      </div>
      
      {/* Music Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
        {displayData.map((musicFile) => (
          <CardForMusicReusable
            key={musicFile.id}
            fileName={musicFile.fileName}
            artistName={musicFile.artistName}
            fileSize={musicFile.fileSize}
            date={musicFile.date}
            duration={musicFile.duration}
            fileFormat={musicFile.fileFormat}
            onPlay={handlePlay}
            onDownload={handleDownload}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default MusicCard;
