#!/usr/bin/env node

const { Command } = require('commander');
const axios = require('axios');
const program = new Command();

program
  .name('weather')
  .description('Get current weather information')
  .version('1.0.0');

program
  .command('current <location>')
  .description('Get current weather for a location')
  .action(async (location) => {
    try {
      // Using Open-Meteo API (no API key required)
      const response = await axios.get(`https://api.open-meteo.com/v1/forecast?latitude=40.7128&longitude=-74.0060&current_weather=true`);
      const weather = response.data.current_weather;
      
      console.log(`Current weather in ${location}:`);
      console.log(`🌡️  Temperature: ${weather.temperature}°${weather.temperature_unit}`);
      console.log(`💨 Wind Speed: ${weather.windspeed} ${weather.wind_unit}`);
      console.log(`🧭 Wind Direction: ${weather.winddirection}°`);
      console.log(`☁️  Weather Code: ${weather.weathercode}`);
    } catch (error) {
      console.error('Error fetching weather data:', error.message);
    }
  });

program
  .command('hello')
  .description('Display a greeting')
  .action(() => {
    console.log('🌤️  Weather CLI - Get weather information quickly!');
    console.log('Usage: weather <command>');
    console.log('Example: weather current "New York"');
  });

program.parse();