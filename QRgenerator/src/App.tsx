import { useState, useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";

function App() {
  const [text, setText] = useState("");
  const qrContainerRef = useRef<HTMLDivElement>(null);

  const downloadQR = () => {
    if (qrContainerRef.current) {
      const canvas = qrContainerRef.current.querySelector("canvas");
      if (canvas) {
        const url = canvas.toDataURL("image/png");
        const link = document.createElement("a");
        link.href = url;
        link.download = `qr-${Date.now()}.png`;
        link.click();
      }
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Generador de QR</h1>
          <p className="text-gray-600 text-sm">Convierte texto en códigos QR al instante</p>
        </div>

        {/* Input Section */}
        <div className="mb-8">
          <label htmlFor="qr-input" className="block text-sm font-semibold text-gray-700 mb-3">
            Ingresa tu texto o URL
          </label>
          <input
            id="qr-input"
            type="text"
            placeholder="Escribe algo..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 transition-all duration-200"
          />
        </div>

        {/* QR Code Display Section */}
        {text ? (
          <div className="flex flex-col items-center gap-4">
            <div ref={qrContainerRef} className="bg-gray-50 p-6 rounded-xl border-2 border-gray-200 flex items-center justify-center">
              <QRCodeCanvas 
                value={text} 
                size={200}
                level="H"
                includeMargin={true}
              />
            </div>
            <p className="text-xs text-gray-500">
              {text.length} caracteres
            </p>
            <button
              onClick={downloadQR}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 active:scale-95"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Descargar QR
            </button>
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-3">📱</div>
            <p className="text-gray-400 font-medium">Escribe para generar un QR</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;