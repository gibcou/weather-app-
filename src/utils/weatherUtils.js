// Weather utility functions

/**
 * Formats temperature with appropriate unit
 * @param {number} temp - Temperature value
 * @param {boolean} isMetric - Whether to use metric units
 * @returns {string} Formatted temperature string
 */
export const formatTemperature = (temp, isMetric) => {
  const unit = isMetric ? '°C' : '°F';
  return `${Math.round(temp)}${unit}`;
};

/**
 * Gets appropriate pressure value and unit
 * @param {number} pressureMb - Pressure in millibars
 * @param {number} pressureIn - Pressure in inches
 * @param {boolean} isMetric - Whether to use metric units
 * @returns {object} Pressure value and unit
 */
export const getPressureData = (pressureMb, pressureIn, isMetric) => {
  return {
    value: isMetric ? pressureMb : pressureIn,
    unit: isMetric ? 'mb' : 'in'
  };
};

/**
 * Gets appropriate wind speed value and unit
 * @param {number} windKph - Wind speed in km/h
 * @param {number} windMph - Wind speed in mph
 * @param {boolean} isMetric - Whether to use metric units
 * @returns {object} Wind speed value and unit
 */
export const getWindData = (windKph, windMph, isMetric) => {
  return {
    value: Math.round(isMetric ? windKph : windMph),
    unit: isMetric ? 'km/h' : 'mph'
  };
};

/**
 * Gets appropriate visibility value and unit
 * @param {number} visKm - Visibility in kilometers
 * @param {number} visMiles - Visibility in miles
 * @param {boolean} isMetric - Whether to use metric units
 * @returns {object} Visibility value and unit
 */
export const getVisibilityData = (visKm, visMiles, isMetric) => {
  return {
    value: isMetric ? visKm : visMiles,
    unit: isMetric ? 'km' : 'miles'
  };
};

/**
 * Formats date to readable string
 * @param {Date} date - Date object
 * @returns {string} Formatted date string
 */
export const formatDate = (date = new Date()) => {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};