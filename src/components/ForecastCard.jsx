import '../styles/ForecastCard.css';
import PropTypes from 'prop-types';
import { formatTemperature } from '../utils/weatherUtils';
import { getWeatherIcon } from '../utils/weatherIcons';

const ForecastCard = ({ forecastData, loading, error, isMetric }) => {
  if (loading) {
    return (
      <div className="forecast-card loading">
        <div className="loading-spinner" />
        <p>Loading forecast data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="forecast-card error">
        <div className="error-icon">⚠️</div>
        <p>{error}</p>
      </div>
    );
  }

  if (!forecastData || !forecastData.forecast || !forecastData.forecast.forecastday) {
    return null;
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  // Get forecast days from WeatherAPI.com data
  const forecastItems = forecastData.forecast.forecastday;

  return (
    <div className="forecast-card">
      <h3 className="forecast-title">5-Day Forecast</h3>
      <div className="forecast-list">
        {forecastItems.map((item, index) => (
          <div key={index} className="forecast-item">
            <div className="forecast-date">
              <span className="day">
                {index === 0 ? 'Today' : formatDate(item.date)}
              </span>
            </div>
            
            <div className="forecast-weather">
              <div className="forecast-icon">
                {getWeatherIcon(item.day.condition.text)}
              </div>
              <div className="forecast-description">
                <span className="weather-main">{item.day.condition.text}</span>
              </div>
            </div>
            
            <div className="forecast-temp">
              <span className="temp-high">
                {formatTemperature(isMetric ? item.day.maxtemp_c : item.day.maxtemp_f, isMetric)}
              </span>
              <span className="temp-low">
                {formatTemperature(isMetric ? item.day.mintemp_c : item.day.mintemp_f, isMetric)}
              </span>
            </div>
            
            <div className="forecast-details">
              <div className="detail-small">
                <span className="detail-icon">💧</span>
                <span>{item.day.avghumidity}%</span>
              </div>
              <div className="detail-small">
                <span className="detail-icon">💨</span>
                <span>{Math.round(isMetric ? item.day.maxwind_kph : item.day.maxwind_mph)}{isMetric ? 'km/h' : 'mph'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

ForecastCard.propTypes = {
  forecastData: PropTypes.array,
  loading: PropTypes.bool,
  error: PropTypes.string,
  isMetric: PropTypes.bool
};

export default ForecastCard;