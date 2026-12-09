export function getWeatherIcon(code) {
  if (code === 0) {
    return "assets/images/icon-sunny.webp";
  }

  if ([1, 2].includes(code)) {
    return "assets/images/icon-partly-cloudy.webp";
  }

  if (code === 3) {
    return "assets/images/icon-overcast.webp";
  }

  if ([45, 48].includes(code)) {
    return "assets/images/icon-fog.webp";
  }

  if ([51, 53, 55, 56, 57].includes(code)) {
    return "assets/images/icon-drizzle.webp";
  }

  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return "assets/images/icon-rain.webp";
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return "assets/images/icon-snow.webp";
  }

  if ([95, 96, 97, 99].includes(code)) {
    return "assets/images/icon-storm.webp";
  }

  return "assets/images/icon-sunny.webp";
}

export function convertTemperature(temp, unit) {
  if (unit === "fahrenheit") {
    return (temp * 9) / 5 + 32;
  }

  return temp;
}

export function convertWindSpeed(wind, windUnit) {
  if (windUnit === "mph") {
    return wind / 1.609344;
  }

  return wind;
}

export function convertPrecipitation(precipitation, precipitationUnit) {
  if (precipitationUnit === "in") {
    return precipitation / 25.4;
  }

  return precipitation;
}
