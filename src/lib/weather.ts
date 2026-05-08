export type WeatherCondition = "clear" | "cloudy" | "rain" | "storm" | "snow" | "fog" | "hot" | "cold";

export interface DayWeather {
  date: string;
  tempMaxC: number;
  tempMinC: number;
  precipMm: number;
  precipProbability: number;
  windKmh: number;
  weatherCode: number;
  condition: WeatherCondition;
  summary: string;
}

function mapWmoCode(code: number, tempMax: number): { condition: WeatherCondition; summary: string } {
  if (tempMax >= 38) return { condition: "hot", summary: "Heat warning" };
  if (tempMax <= 2) return { condition: "cold", summary: "Cold" };
  if ([0, 1].includes(code)) return { condition: "clear", summary: "Sunny" };
  if ([2, 3].includes(code)) return { condition: "cloudy", summary: "Cloudy" };
  if ([45, 48].includes(code)) return { condition: "fog", summary: "Foggy" };
  if ([51, 53, 55, 56, 57, 61, 63, 80, 81].includes(code)) return { condition: "rain", summary: "Light rain" };
  if ([65, 82].includes(code)) return { condition: "rain", summary: "Heavy rain" };
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { condition: "snow", summary: "Snow" };
  if ([95, 96, 99].includes(code)) return { condition: "storm", summary: "Thunderstorm" };
  return { condition: "cloudy", summary: "Mixed" };
}

export async function geocodeDestination(name: string): Promise<{ lat: number; lng: number } | null> {
  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1&language=en&format=json`;
    const r = await fetch(url, { next: { revalidate: 86400 } });
    const data = await r.json();
    const hit = data.results?.[0];
    return hit ? { lat: hit.latitude, lng: hit.longitude } : null;
  } catch (e) {
    console.error("geocode failed:", e);
    return null;
  }
}

export async function fetchWeather(
  lat: number,
  lng: number,
  startDate: string,
  endDate: string
): Promise<DayWeather[]> {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max&timezone=auto&start_date=${startDate}&end_date=${endDate}`;
    const r = await fetch(url, { next: { revalidate: 3600 } });
    const data = await r.json();

    if (!data.daily?.time?.length) return [];

    return data.daily.time.map((date: string, i: number) => {
      const tempMax = data.daily.temperature_2m_max[i] ?? 20;
      const code = data.daily.weather_code[i] ?? 0;
      const { condition, summary } = mapWmoCode(code, tempMax);
      return {
        date,
        tempMaxC: Math.round(tempMax),
        tempMinC: Math.round(data.daily.temperature_2m_min[i] ?? 10),
        precipMm: data.daily.precipitation_sum[i] ?? 0,
        precipProbability: data.daily.precipitation_probability_max[i] ?? 0,
        windKmh: Math.round(data.daily.wind_speed_10m_max[i] ?? 0),
        weatherCode: code,
        condition,
        summary,
      };
    });
  } catch (e) {
    console.error("weather fetch failed:", e);
    return [];
  }
}
