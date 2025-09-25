import { useState } from 'react';
import PropTypes from 'prop-types';
import '../styles/SearchBar.css';
import { CURRENT_LOCATION_KEY } from '../constants';

const SearchBar = ({ onSearch, loading, locationLoading }) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedCity = city.trim();
    if (trimmedCity) {
      onSearch(trimmedCity);
      setCity(''); // Clear input after search
    }
  };

  const handleCurrentLocation = () => {
    onSearch(CURRENT_LOCATION_KEY);
  };

  const isDisabled = loading || locationLoading;
  const canSubmit = !isDisabled && city.trim();

  return (
    <div className="search-bar">
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-container">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name..."
            className="search-input"
            disabled={isDisabled}
          />
          <button 
            type="submit" 
            className="search-button"
            disabled={!canSubmit}
            aria-label="Search weather"
          >
            {loading ? (
              <div className="search-spinner" />
            ) : (
              <span className="search-icon">🔍</span>
            )}
          </button>
        </div>
      </form>
      
      <button 
        onClick={handleCurrentLocation}
        className="location-button"
        disabled={isDisabled}
        title={locationLoading ? "Detecting location..." : "Use current location"}
        aria-label="Use current location"
      >
        {locationLoading ? (
          <div className="search-spinner" />
        ) : (
          <span className="location-icon">📍</span>
        )}
        <span className="location-text">
          {locationLoading ? "Detecting location..." : "Current Location"}
        </span>
      </button>
    </div>
  );
};

SearchBar.propTypes = {
  onSearch: PropTypes.func.isRequired,
  loading: PropTypes.bool,
  locationLoading: PropTypes.bool
};

export default SearchBar;