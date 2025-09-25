import { useState, useEffect } from 'react'
import './App.css'
import WeatherCard from './components/WeatherCard'
import ForecastCard from './components/ForecastCard'
import SearchBar from './components/SearchBar'
import { getCurrentWeather, getForecast, getCurrentLocationWeather } from './services/weatherApi'
import { DEFAULT_CITY, CURRENT_LOCATION_KEY, ERROR_MESSAGES } from './constants'

function App() {
  const [weatherData, setWeatherData] = useState(null)
  const [forecastData, setForecastData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [locationLoading, setLocationLoading] = useState(false)
  const [error, setError] = useState(null)
  const [isMetric, setIsMetric] = useState(false) // false = Imperial (°F), true = Metric (°C)

  const fetchWeatherData = async (city) => {
    setLoading(true)
    setError(null)
    
    try {
      let currentWeather
      let forecast
      
      if (city === CURRENT_LOCATION_KEY) {
        setLocationLoading(true)
        currentWeather = await getCurrentLocationWeather()
        
        // Use the location name from the API response
        const locationName = currentWeather.location.name;
        forecast = await getForecast(locationName)
        setLocationLoading(false)
      } else {
        currentWeather = await getCurrentWeather(city)
        forecast = await getForecast(city)
      }
      
      setWeatherData(currentWeather)
      setForecastData(forecast)
    } catch (err) {
      console.error('Error in fetchWeatherData:', err);
      setError(err.message || ERROR_MESSAGES.FETCH_FAILED)
      setWeatherData(null)
      setForecastData(null)
      setLocationLoading(false)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // Load default weather data on app start
    fetchWeatherData(DEFAULT_CITY)
  }, [])

  const handleUnitToggle = (metric) => {
    setIsMetric(metric)
  }

  return (
    <div className="app">
      <div className="app-container">
        <header className="app-header">
          <h1 className="app-title">
            <span className="weather-emoji">🌤️</span>
            Weather App
          </h1>
          <p className="app-subtitle">Get real-time weather updates for any city</p>
          
          <div className="unit-buttons">
            <button 
              className={`unit-btn-separate ${!isMetric ? 'active' : ''}`}
              onClick={() => handleUnitToggle(false)}
            >
              °F
            </button>
            <button 
              className={`unit-btn-separate ${isMetric ? 'active' : ''}`}
              onClick={() => handleUnitToggle(true)}
            >
              °C
            </button>
          </div>
        </header>

        <SearchBar 
          onSearch={fetchWeatherData} 
          loading={loading} 
          locationLoading={locationLoading} 
        />

        <main className="app-main">
          <WeatherCard 
            weatherData={weatherData} 
            loading={loading} 
            error={error} 
            locationLoading={locationLoading}
            isMetric={isMetric}
          />
          
          {weatherData && !loading && !error && (
            <ForecastCard 
              forecastData={forecastData} 
              loading={loading} 
              error={error} 
              isMetric={isMetric}
            />
          )}
        </main>

        <footer className="app-footer">
          <p>Built with React & OpenWeatherMap API</p>
        </footer>
      </div>
    </div>
  )
}

export default App
