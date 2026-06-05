import React, { useState, useRef } from 'react';
import { Camera, Upload, ScanLine, Image as ImageIcon } from 'lucide-react';
import { Button } from '../components/ui/button';
import { scanImageApi } from '../services';

export default function CameraScanPage() {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [mode, setMode] = useState<'DISEASE' | 'RIPENESS'>('DISEASE');

  const startCamera = async () => {
    try {
      // Ưu tiên camera sau (điện thoại), nếu không có thì dùng camera trước (laptop)
      let mediaStream;
      try {
        mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { exact: 'environment' } } });
      } catch (e) {
        mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      }
      setStream(mediaStream);
      setImagePreview(null);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      alert('Máy của bạn không có Camera, hoặc bạn đã chặn quyền truy cập Camera. Vui lòng dùng nút Tải ảnh lên!');
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      stopCamera();
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const captureAndScan = async () => {
    let imageUrl = imagePreview;
    
    // Nếu đang dùng camera, chụp một frame
    if (stream && videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        imageUrl = canvas.toDataURL('image/jpeg');
        setImagePreview(imageUrl);
        stopCamera();
      }
    }

    if (!imageUrl) return;

    setScanning(true);
    setResult(null);

    try {
      const res = await scanImageApi(imageUrl, mode, 1); // Giả lập garden_id = 1
      setResult(res.diagnosis);
    } catch (err: any) {
      alert(err.message || 'Có lỗi khi quét ảnh');
    } finally {
      setScanning(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
        <h2 className="text-xl font-bold mb-4">Quét Camera Trí Tuệ Nhân Tạo</h2>
        
        <div className="flex flex-wrap gap-4 mb-6">
          <Button 
            variant={mode === 'DISEASE' ? 'default' : 'outline'} 
            onClick={() => setMode('DISEASE')}
          >
            Nhận diện bệnh hại
          </Button>
          <Button 
            variant={mode === 'RIPENESS' ? 'default' : 'outline'} 
            onClick={() => setMode('RIPENESS')}
          >
            Đánh giá độ chín trái mít
          </Button>
        </div>

        <div className="aspect-video bg-black/5 rounded-xl overflow-hidden relative flex items-center justify-center border-2 border-dashed border-border mb-6">
          {!stream && !imagePreview && (
            <div className="text-center text-muted-foreground p-6">
              <Camera className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Mở camera hoặc tải ảnh lên để bắt đầu phân tích</p>
            </div>
          )}
          
          {stream && (
            <video 
              ref={(video) => {
                if (video) {
                  video.srcObject = stream;
                }
              }}
              autoPlay 
              playsInline 
              className="w-full h-full object-cover"
            />
          )}

          {imagePreview && (
            <img 
              src={imagePreview} 
              alt="Preview" 
              className="w-full h-full object-contain bg-black/90"
            />
          )}

          {scanning && (
            <div className="absolute inset-0 bg-primary/20 flex items-center justify-center backdrop-blur-sm">
              <div className="text-center">
                <ScanLine className="w-16 h-16 text-primary animate-bounce mx-auto mb-4" />
                <p className="text-lg font-bold text-primary bg-white/80 px-4 py-2 rounded-full shadow">
                  AI đang phân tích hình ảnh...
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-4 justify-center">
          {!stream && (
            <Button onClick={startCamera} variant="outline" className="gap-2">
              <Camera className="w-4 h-4" /> Mở Camera
            </Button>
          )}
          {stream && (
            <Button onClick={stopCamera} variant="destructive" className="gap-2">
              Tắt Camera
            </Button>
          )}
          <label className="cursor-pointer">
            <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
            <div className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 gap-2">
              <Upload className="w-4 h-4" /> Tải ảnh lên
            </div>
          </label>

          {(stream || imagePreview) && (
            <Button onClick={captureAndScan} disabled={scanning} className="gap-2 shadow-lg shadow-primary/20 font-bold px-8">
              <ScanLine className="w-4 h-4" /> Bắt đầu Quét AI
            </Button>
          )}
        </div>
      </div>

      {result && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-6 animate-in slide-in-from-bottom-4 shadow-sm">
          <h3 className="text-lg font-bold text-green-800 mb-4 flex items-center gap-2">
            <ImageIcon className="w-5 h-5" /> Kết quả phân tích ({result.diagnosis_type === 'DISEASE' ? 'Bệnh hại' : 'Độ chín'})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div>
                <p className="text-sm text-green-600/80 font-medium">Kết luận AI</p>
                <p className="text-xl font-bold text-green-900">{result.result_label}</p>
              </div>
              <div>
                <p className="text-sm text-green-600/80 font-medium">Độ tin cậy (Confidence)</p>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-green-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-green-600 rounded-full" 
                      style={{ width: `${(result.confidence * 100).toFixed(0)}%` }}
                    />
                  </div>
                  <span className="font-bold text-green-700">{(result.confidence * 100).toFixed(1)}%</span>
                </div>
              </div>
            </div>
            <div>
              <p className="text-sm text-green-600/80 font-medium mb-1">Khuyến nghị xử lý / Tư vấn</p>
              <p className="bg-white/60 p-3 rounded-lg text-green-900 border border-green-200/50">
                {result.recommendation}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
