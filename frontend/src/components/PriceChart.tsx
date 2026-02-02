import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { PriceHistory } from '../types/crypto.types';
import { cryptoService } from '../services/cryptoService';
import { formatPrice } from '../utils/formatters';

interface PriceChartProps {
  crypto_id: number;
  symbol: string;
  hours: number;
}

export const PriceChart = ({ crypto_id, symbol, hours }: PriceChartProps) => {
  const [data, setData] = useState<PriceHistory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setLoading(true);
        const history = await cryptoService.getPriceHistory(crypto_id, hours);
        setData(history);
      } catch (error) {
        console.error('Error fetching history:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [crypto_id, hours]);

  if (loading) {
    return <div className="text-center py-8">Cargando gráfico...</div>;
  }

  if (data.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No hay datos históricos disponibles aún. Los datos se recolectan cada actualización.
      </div>
    );
  }

  const chartData = data.map(item => ({
    time: new Date(item.recorded_at).toLocaleTimeString('es-CO', { 
      hour: '2-digit', 
      minute: '2-digit' 
    }),
    price: Number(item.price),
    volume: Number(item.volume_24h) / 1e6
  }));

  // Formatter for Y-axis
  const formatYAxisPrice = (value: number): string => {
    if (value >= 1000) {
      return `$${(value / 1000).toFixed(0)}k`;
    }
    return `$${value.toFixed(2)}`;
  };

  return (
    <div className="w-full">
      <h3 className="text-lg font-bold mb-4">{symbol} - Últimas {hours} horas</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="time" 
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            yAxisId="price"
            tickFormatter={formatYAxisPrice}
            style={{ fontSize: '12px' }}
            width={60}
          />
          <YAxis 
            yAxisId="volume" 
            orientation="right"
            tickFormatter={(value) => `$${value.toFixed(0)}M`}
            style={{ fontSize: '12px' }}
            width={60}
          />
          <Tooltip 
            formatter={(value: number | string | undefined, name?: string) => {
              const safeName = name ?? '';
              if (value === undefined || value === null) return ['N/A', safeName];
              if (safeName === 'Precio') return [formatPrice(Number(value)), 'Precio'];
              return [`$${Number(value).toFixed(2)}M`, 'Volumen'];
            }}
            contentStyle={{ fontSize: '14px' }}
          />
          <Legend />
          <Line 
            yAxisId="price"
            type="monotone" 
            dataKey="price" 
            stroke="#2563eb" 
            strokeWidth={2}
            name="Precio"
            dot={false}
          />
          <Line 
            yAxisId="volume"
            type="monotone" 
            dataKey="volume" 
            stroke="#10b981" 
            strokeWidth={2}
            name="Volumen (M)"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
