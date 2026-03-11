import { useEffect, useRef } from 'react';
import { MapPin, Hospital, AlertCircle } from 'lucide-react';

interface EmergencyService {
  id: string;
  name: string;
  distance: string;
  type: 'police' | 'hospital' | 'fire';
  phone: string;
}

interface DashboardMapProps {
  emergencyServices: EmergencyService[];
}

export default function DashboardMap({ emergencyServices }: DashboardMapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = 400;

    // Clear canvas
    ctx.fillStyle = '#f0f9ff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    ctx.strokeStyle = '#e0e7ff';
    ctx.lineWidth = 1;
    for (let i = 0; i < canvas.width; i += 50) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvas.height);
      ctx.stroke();
    }
    for (let i = 0; i < canvas.height; i += 50) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(canvas.width, i);
      ctx.stroke();
    }

    // Draw user location (center)
    const userX = canvas.width / 2;
    const userY = canvas.height / 2;

    // Draw user marker
    ctx.fillStyle = '#3B4A3A';
    ctx.beginPath();
    ctx.arc(userX, userY, 12, 0, Math.PI * 2);
    ctx.fill();

    // Draw user location label
    ctx.fillStyle = '#3B4A3A';
    ctx.font = 'bold 12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('You', userX, userY + 30);

    // Draw emergency services
    const serviceColors: Record<string, string> = {
      police: '#2563eb',
      hospital: '#dc2626',
      fire: '#f97316',
    };

    emergencyServices.forEach((service, index) => {
      // Calculate position around user
      const angle = (index * (Math.PI * 2)) / emergencyServices.length;
      const distance = 100;
      const x = userX + Math.cos(angle) * distance;
      const y = userY + Math.sin(angle) * distance;

      const color = serviceColors[service.type] || '#6b7280';

      // Draw line from user to service
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(userX, userY);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw service marker
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, 10, 0, Math.PI * 2);
      ctx.fill();

      // Draw service label
      ctx.fillStyle = '#3B4A3A';
      ctx.font = '11px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(service.name.split(' ')[0], x, y + 25);
      ctx.fillText(service.distance, x, y + 38);
    });

    // Draw compass
    const compassX = canvas.width - 40;
    const compassY = 40;
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#3B4A3A';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(compassX, compassY, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Draw N indicator
    ctx.fillStyle = '#3B4A3A';
    ctx.font = 'bold 12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('N', compassX, compassY - 2);
  }, [emergencyServices]);

  return (
    <div className="w-full">
      <canvas
        ref={canvasRef}
        className="w-full border border-gray-200 rounded-lg bg-blue-50"
        style={{ minHeight: '400px' }}
      />
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex items-center p-3 bg-blue-50 rounded-lg border border-blue-200">
          <div className="w-4 h-4 bg-blue-600 rounded-full mr-3"></div>
          <span className="text-sm text-foreground">Police Station</span>
        </div>
        <div className="flex items-center p-3 bg-red-50 rounded-lg border border-red-200">
          <div className="w-4 h-4 bg-red-600 rounded-full mr-3"></div>
          <span className="text-sm text-foreground">Hospital</span>
        </div>
        <div className="flex items-center p-3 bg-orange-50 rounded-lg border border-orange-200">
          <div className="w-4 h-4 bg-orange-600 rounded-full mr-3"></div>
          <span className="text-sm text-foreground">Fire Department</span>
        </div>
      </div>
    </div>
  );
}
