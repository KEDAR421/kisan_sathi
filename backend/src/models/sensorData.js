import pool from '../config/database.js';

class SensorData {
  static async getLatestSoilData() {
    const query = `
      SELECT ph, moisture, timestamp 
      FROM soil_data 
      ORDER BY timestamp DESC 
      LIMIT 1
    `;
    const result = await pool.query(query);
    return result.rows[0];
  }

  static async getLatestWaterData() {
    const query = `
      SELECT turbidity, tds, ph, timestamp 
      FROM water_data 
      ORDER BY timestamp DESC 
      LIMIT 1
    `;
    const result = await pool.query(query);
    return result.rows[0];
  }

  static async getLatestWeatherData() {
    const query = `
      SELECT temperature, pressure, humidity, rainfall, timestamp 
      FROM weather_data 
      ORDER BY timestamp DESC 
      LIMIT 1
    `;
    const result = await pool.query(query);
    return result.rows[0];
  }

  static async insertSoilData(ph, moisture) {
    const query = `
      INSERT INTO soil_data (ph, moisture, timestamp)
      VALUES ($1, $2, NOW())
      RETURNING *
    `;
    const result = await pool.query(query, [ph, moisture]);
    return result.rows[0];
  }

  static async insertWaterData(turbidity, tds, ph) {
    const query = `
      INSERT INTO water_data (turbidity, tds, ph, timestamp)
      VALUES ($1, $2, $3, NOW())
      RETURNING *
    `;
    const result = await pool.query(query, [turbidity, tds, ph]);
    return result.rows[0];
  }

  static async insertWeatherData(temperature, pressure, humidity, rainfall) {
    const query = `
      INSERT INTO weather_data (temperature, pressure, humidity, rainfall, timestamp)
      VALUES ($1, $2, $3, $4, NOW())
      RETURNING *
    `;
    const result = await pool.query(query, [temperature, pressure, humidity, rainfall]);
    return result.rows[0];
  }

  static async getHistoricalData(table, hours = 24) {
    const query = `
      SELECT * FROM ${table}
      WHERE timestamp >= NOW() - INTERVAL '${hours} hours'
      ORDER BY timestamp ASC
    `;
    const result = await pool.query(query);
    return result.rows;
  }
}

export default SensorData; 