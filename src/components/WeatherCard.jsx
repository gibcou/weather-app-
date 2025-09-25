import '../styles/WeatherCard.css';
import PropTypes from 'prop-types';
import { formatTemperature, getPressureData, getWindData, getVisibilityData, formatDate } from '../utils/weatherUtils';
import { getWeatherIcon } from '../utils/weatherIcons';

const WeatherCard = ({ weatherData, loading, error, locationLoading, isMetric }) => {
  if (loading || locationLoading) {
    return (
      <div className="weather-card loading">
        <div className="loading-spinner" />
        <p>{locationLoading ? 'Detecting your location...' : 'Loading weather data...'}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="weather-card error">
        <div className="error-icon">⚠️</div>
        <p>{error}</p>
      </div>
    );
  }

  if (!weatherData) {
    return null;
  }

  const {
    location: { name, country },
    current: { 
      temp_f, 
      temp_c,
      feelslike_f, 
      feelslike_c,
      humidity, 
      pressure_in,
      pressure_mb,
      condition: { text: description, icon },
      wind_mph,
      wind_kph,
      vis_miles,
      vis_km,
      uv
    }
  } = weatherData;

  // Get formatted data using utility functions
  const temperature = formatTemperature(isMetric ? temp_c : temp_f, isMetric);
  const feelsLike = formatTemperature(isMetric ? feelslike_c : feelslike_f, isMetric);
  const pressure = getPressureData(pressure_mb, pressure_in, isMetric);
  const wind = getWindData(wind_kph, wind_mph, isMetric);
  const visibility = getVisibilityData(vis_km, vis_miles, isMetric);
  const currentDate = formatDate();
  const weatherIcon = getWeatherIcon(description);

  return (
    <div className="weather-card">
      <div className="weather-header">
        <div className="location">
          <h2>{name}, {country}</h2>
          <p className="date">{currentDate}</p>
        </div>
      </div>

      <div className="weather-main">
        <div className="temperature-section">
          <div className="weather-icon">
            {weatherIcon}
          </div>
          <div className="temperature">
            <span className="temp-value">{temperature.split('°')[0]}</span>
            <span className="temp-unit">°{temperature.split('°')[1]}</span>
          </div>
        </div>
        
        <div className="weather-description">
          <h3>{description}</h3>
          <p className="feels-like">Feels like {feelsLike}</p>
        </div>
      </div>

      <div className="weather-details">
        <div className="detail-item">
          <div className="detail-icon">💧</div>
          <div className="detail-info">
            <span className="detail-label">Humidity</span>
            <span className="detail-value">{humidity}%</span>
          </div>
        </div>
        
        <div className="detail-item">
          <div className="detail-icon">💨</div>
          <div className="detail-info">
            <span className="detail-label">Wind Speed</span>
            <span className="detail-value">{wind.value} {wind.unit}</span>
          </div>
        </div>
        
        <div className="detail-item">
          <div className="detail-icon">🌡️</div>
          <div className="detail-info">
            <span className="detail-label">Pressure</span>
            <span className="detail-value">{pressure.value.toFixed(2)} {pressure.unit}</span>
          </div>
        </div>
        
        <div className="detail-item">
          <div className="detail-icon">👁️</div>
          <div className="detail-info">
            <span className="detail-label">Visibility</span>
            <span className="detail-value">{visibility.value} {visibility.unit}</span>
          </div>
        </div>

        <div className="detail-item">
          <div className="detail-icon">☀️</div>
          <div className="detail-info">
            <span className="detail-label">UV Index</span>
            <span className="detail-value">{uv}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

WeatherCard.propTypes = {
  weatherData: PropTypes.object,
  loading: PropTypes.bool,
  error: PropTypes.string,
  locationLoading: PropTypes.bool,
  isMetric: PropTypes.bool
};

export default WeatherCard;