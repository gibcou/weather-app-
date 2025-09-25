const API_KEY = '3dac3e9547c0429bb99175451252409'; // WeatherAPI.com API key
const BASE_URL = 'http://api.weatherapi.com/v1';

// For demo purposes, we'll use mock data when API key is 'demo_key'
const mockCurrentWeather = {
  location: {
    name: "New York",
    region: "New York",
    country: "United States of America",
    lat: 40.71,
    lon: -74.01
  },
  current: {
    temp_c: 22,
    temp_f: 72,
    condition: {
      text: "Clear",
      icon: "//cdn.weatherapi.com/weather/64x64/day/113.png",
      code: 1000
    },
    wind_mph: 7.8,
    wind_kph: 12.6,
    wind_degree: 230,
    wind_dir: "SW",
    pressure_mb: 1013,
    pressure_in: 29.91,
    precip_mm: 0,
    precip_in: 0,
    humidity: 65,
    cloud: 0,
    feelslike_c: 25,
    feelslike_f: 77,
    vis_km: 16,
    vis_miles: 10,
    uv: 6
  }
};

const mockForecast = {
  location: {
    name: "New York",
    region: "New York", 
    country: "United States of America"
  },
  forecast: {
    forecastday: [
      {
        date: "2024-01-15",
        day: {
          maxtemp_c: 22,
          mintemp_c: 15,
          avgtemp_c: 18,
          maxwind_mph: 8.9,
          maxwind_kph: 14.4,
          totalprecip_mm: 0,
          totalprecip_in: 0,
          avgvis_km: 16,
          avgvis_miles: 10,
          avghumidity: 65,
          condition: {
            text: "Clear",
            icon: "//cdn.weatherapi.com/weather/64x64/day/113.png",
            code: 1000
          }
        }
      },
      {
        date: "2024-01-16",
        day: {
          maxtemp_c: 18,
          mintemp_c: 12,
          avgtemp_c: 15,
          maxwind_mph: 6.2,
          maxwind_kph: 10.1,
          totalprecip_mm: 0,
          totalprecip_in: 0,
          avgvis_km: 16,
          avgvis_miles: 10,
          avghumidity: 70,
          condition: {
            text: "Partly Cloudy",
            icon: "//cdn.weatherapi.com/weather/64x64/day/116.png",
            code: 1003
          }
        }
      },
      {
        date: "2024-01-17",
        day: {
          maxtemp_c: 25,
          mintemp_c: 18,
          avgtemp_c: 21,
          maxwind_mph: 9.4,
          maxwind_kph: 15.1,
          totalprecip_mm: 2.5,
          totalprecip_in: 0.1,
          avgvis_km: 12,
          avgvis_miles: 7,
          avghumidity: 60,
          condition: {
            text: "Light Rain",
            icon: "//cdn.weatherapi.com/weather/64x64/day/296.png",
            code: 1183
          }
        }
      },
      {
        date: "2024-01-18",
        day: {
          maxtemp_c: 20,
          mintemp_c: 14,
          avgtemp_c: 17,
          maxwind_mph: 6.9,
          maxwind_kph: 11.2,
          totalprecip_mm: 0,
          totalprecip_in: 0,
          avgvis_km: 16,
          avgvis_miles: 10,
          avghumidity: 75,
          condition: {
            text: "Overcast",
            icon: "//cdn.weatherapi.com/weather/64x64/day/122.png",
            code: 1009
          }
        }
      },
      {
        date: "2024-01-19",
        day: {
          maxtemp_c: 23,
          mintemp_c: 16,
          avgtemp_c: 19,
          maxwind_mph: 8.5,
          maxwind_kph: 13.7,
          totalprecip_mm: 0,
          totalprecip_in: 0,
          avgvis_km: 16,
          avgvis_miles: 10,
          avghumidity: 68,
          condition: {
            text: "Clear",
            icon: "//cdn.weatherapi.com/weather/64x64/day/113.png",
            code: 1000
          }
        }
      }
    ]
  }
};

export const getCurrentWeather = async (city) => {
  if (API_KEY === 'demo_key') {
    // Return mock data for demo
    return { ...mockCurrentWeather, location: { ...mockCurrentWeather.location, name: city || "New York" } };
  }

  try {
    const url = `${BASE_URL}/current.json?key=${API_KEY}&q=${encodeURIComponent(city)}&aqi=no&units=f`;
    console.log('Fetching weather from:', url);
    
    const response = await fetch(url);
    
    console.log('Response status:', response.status);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('API Error:', errorData);
      
      if (response.status === 401) {
        throw new Error('Invalid API key. Please check your WeatherAPI.com API key.');
      } else if (response.status === 400 || errorData.error?.code === 1006) {
        throw new Error(`City "${city}" not found. Please check the spelling and try again.`);
      } else {
        throw new Error(errorData.error?.message || `Weather data not available (Error ${response.status})`);
      }
    }
    
    const data = await response.json();
    console.log('Weather data received:', data);
    return data;
  } catch (error) {
    console.error('Error fetching current weather:', error);
    throw error;
  }
};

export const getForecast = async (city) => {
  if (API_KEY === 'demo_key') {
    // Return mock data for demo
    return mockForecast;
  }

  try {
    const url = `${BASE_URL}/forecast.json?key=${API_KEY}&q=${encodeURIComponent(city)}&days=5&aqi=no&alerts=no&units=f`;
    console.log('Fetching forecast from:', url);
    
    const response = await fetch(url);
    
    console.log('Forecast response status:', response.status);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Forecast API Error:', errorData);
      
      if (response.status === 401) {
        throw new Error('Invalid API key for forecast data.');
      } else if (response.status === 400 || errorData.error?.code === 1006) {
        throw new Error(`Forecast for "${city}" not found.`);
      } else {
        throw new Error(errorData.error?.message || `Forecast data not available (Error ${response.status})`);
      }
    }
    
    const data = await response.json();
    console.log('Forecast data received:', data);
    return data;
  } catch (error) {
    console.error('Error fetching forecast:', error);
    throw error;
  }
};

// IP-based location fallback function
const getLocationFromIP = async () => {
  try {
    console.log('Attempting IP-based location detection...');
    const response = await fetch('https://ipapi.co/json/');
    
    if (!response.ok) {
      throw new Error('IP location service unavailable');
    }
    
    const data = await response.json();
    console.log('IP location data received:', data);
    
    if (data.error) {
      throw new Error(data.reason || 'IP location detection failed');
    }
    
    const locationInfo = {
      latitude: data.latitude,
      longitude: data.longitude,
      city: data.city,
      region: data.region,
      country: data.country_name
    };
    
    console.log('🌍 Detected location:', {
      city: locationInfo.city,
      region: locationInfo.region,
      country: locationInfo.country,
      coordinates: `${locationInfo.latitude}, ${locationInfo.longitude}`
    });
    
    // Return coordinates in the format expected by WeatherAPI
    return locationInfo;
  } catch (error) {
    console.error('IP-based location failed:', error);
    throw new Error('Unable to determine location from IP address');
  }
};

export const getCurrentLocationWeather = async () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      console.log('Geolocation not supported, trying IP-based location...');
      // Fallback to IP-based location immediately if geolocation is not supported
      getLocationFromIP()
        .then(async (location) => {
          const coords = `${location.latitude},${location.longitude}`;
          
          if (API_KEY === 'demo_key') {
            console.log('Using mock data for demo');
            resolve(mockCurrentWeather);
            return;
          }

          const url = `${BASE_URL}/current.json?key=${API_KEY}&q=${coords}&aqi=no&units=f`;
          console.log('Fetching IP-based location weather from:', url);
          
          const response = await fetch(url);
          
          if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.error('Location API Error:', errorData);
            throw new Error(errorData.error?.message || 'Unable to fetch weather for your location');
          }
          
          const data = await response.json();
          console.log('IP-based location weather data received:', data);
          resolve(data);
        })
        .catch(reject);
      return;
    }

    console.log('Requesting geolocation...');
    
    // First try with high accuracy but shorter timeout
    const tryHighAccuracy = () => {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const coords = `${latitude},${longitude}`;
            console.log('Geolocation successful (high accuracy):', { latitude, longitude });
            
            if (API_KEY === 'demo_key') {
              console.log('Using mock data for demo');
              resolve(mockCurrentWeather);
              return;
            }

            const url = `${BASE_URL}/current.json?key=${API_KEY}&q=${coords}&aqi=no&units=f`;
            console.log('Fetching location weather from:', url);
            
            const response = await fetch(url);
            
            if (!response.ok) {
              const errorData = await response.json().catch(() => ({}));
              console.error('Location API Error:', errorData);
              throw new Error(errorData.error?.message || 'Unable to fetch weather for your location');
            }
            
            const data = await response.json();
            console.log('Location weather data received:', data);
            resolve(data);
          } catch (error) {
            console.error('Error fetching location weather:', error);
            reject(error);
          }
        },
        (error) => {
          console.log('High accuracy geolocation failed, trying low accuracy...');
          tryLowAccuracy();
        },
        {
          enableHighAccuracy: true,
          timeout: 8000, // Shorter timeout for high accuracy
          maximumAge: 300000 // 5 minutes
        }
      );
    };

    // Fallback with lower accuracy but longer timeout
    const tryLowAccuracy = () => {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const coords = `${latitude},${longitude}`;
            console.log('Geolocation successful (low accuracy):', { latitude, longitude });
            
            if (API_KEY === 'demo_key') {
              console.log('Using mock data for demo');
              resolve(mockCurrentWeather);
              return;
            }

            const url = `${BASE_URL}/current.json?key=${API_KEY}&q=${coords}&aqi=no&units=f`;
            console.log('Fetching location weather from:', url);
            
            const response = await fetch(url);
            
            if (!response.ok) {
              const errorData = await response.json().catch(() => ({}));
              console.error('Location API Error:', errorData);
              throw new Error(errorData.error?.message || 'Unable to fetch weather for your location');
            }
            
            const data = await response.json();
            console.log('Location weather data received:', data);
            resolve(data);
          } catch (error) {
            console.error('Error fetching location weather:', error);
            reject(error);
          }
        },
        (error) => {
          console.error('Geolocation error (both attempts failed), trying IP-based location...', error);
          
          // Final fallback to IP-based location
          getLocationFromIP()
            .then(async (location) => {
              const coords = `${location.latitude},${location.longitude}`;
              
              if (API_KEY === 'demo_key') {
                console.log('Using mock data for demo');
                resolve(mockCurrentWeather);
                return;
              }

              const url = `${BASE_URL}/current.json?key=${API_KEY}&q=${coords}&aqi=no&units=f`;
              console.log('Fetching IP-based fallback weather from:', url);
              
              const response = await fetch(url);
              
              if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                console.error('Location API Error:', errorData);
                throw new Error(errorData.error?.message || 'Unable to fetch weather for your location');
              }
              
              const data = await response.json();
              console.log('IP-based fallback weather data received:', data);
              resolve(data);
            })
            .catch((ipError) => {
              console.error('All location methods failed:', { gpsError: error, ipError });
              let errorMessage = 'Unable to retrieve your location. ';
              
              switch(error.code) {
                case error.PERMISSION_DENIED:
                  errorMessage += 'Location access was denied and IP-based location failed. Please enable location permissions in your browser settings or search for your city manually.';
                  break;
                case error.POSITION_UNAVAILABLE:
                  errorMessage += 'Location information is unavailable and IP-based location failed. Please try searching for your city manually.';
                  break;
                case error.TIMEOUT:
                  errorMessage += 'Location request timed out and IP-based location failed. Please check your internet connection or try searching for your city manually.';
                  break;
                default:
                  errorMessage += 'All location detection methods failed. Please try searching for your city manually.';
                  break;
              }
              
              reject(new Error(errorMessage));
            });
        },
        {
          enableHighAccuracy: false,
          timeout: 20000, // Longer timeout for low accuracy
          maximumAge: 600000 // 10 minutes for cached position
        }
      );
    };

    // Start with high accuracy attempt
    tryHighAccuracy();
  });
};