import React, { useState, useRef } from 'react';
import { Upload, X, Camera, Loader2 } from 'lucide-react';
import type { DiseaseDetection } from '../types';

interface PlantDiseaseDetectionProps {
  onDetection: (result: DiseaseDetection) => void;
}

const PlantDiseaseDetection: React.FC<PlantDiseaseDetectionProps> = ({ onDetection }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<DiseaseDetection | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      processImage(file);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processImage(file);
    }
  };

  const processImage = async (file: File) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      const imageDataUrl = e.target?.result as string;
      setSelectedImage(imageDataUrl);
      await analyzeImage(file);
    };
    reader.readAsDataURL(file);
  };

  const analyzeImage = async (file: File) => {
    setIsAnalyzing(true);
    try {
      // Mock API call - replace with actual ML model integration
      await new Promise(resolve => setTimeout(resolve, 2000));
      const mockResult: DiseaseDetection = {
        disease: "Late Blight",
        confidence: 0.92,
        description: "Late blight is a devastating disease that affects tomatoes and potatoes. It is caused by the fungus-like organism Phytophthora infestans.",
        treatment: [
          "Remove and destroy infected plant parts",
          "Apply appropriate fungicide",
          "Improve air circulation around plants"
        ],
        preventiveMeasures: [
          "Use resistant varieties",
          "Practice crop rotation",
          "Maintain proper plant spacing"
        ]
      };
      setResult(mockResult);
      onDetection(mockResult);
    } catch (error) {
      console.error('Error analyzing image:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          isDragging ? 'border-green-500 bg-green-50' : 'border-gray-300'
        } ${selectedImage ? 'border-solid' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {!selectedImage ? (
          <div className="space-y-4">
            <div className="flex justify-center">
              <Upload className="w-12 h-12 text-gray-400" />
            </div>
            <div className="text-gray-600">
              <p className="font-medium">Drag and drop your plant image here</p>
              <p className="text-sm">or</p>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="mt-2 px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors inline-flex items-center gap-2"
              >
                <Camera className="w-4 h-4" />
                Choose Image
              </button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative max-w-md mx-auto">
              <img
                src={selectedImage}
                alt="Selected plant"
                className="rounded-lg max-h-64 mx-auto"
              />
              <button
                onClick={handleReset}
                className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {isAnalyzing ? (
              <div className="flex items-center justify-center gap-2 text-gray-600">
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing image...
              </div>
            ) : result ? (
              <div className="text-left space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {result.disease}
                  </h3>
                  <span
                    className="px-2 py-1 rounded-full text-sm font-medium"
                    style={{
                      backgroundColor: `rgba(${
                        result.confidence > 0.9 ? '34, 197, 94' :
                        result.confidence > 0.7 ? '234, 179, 8' :
                        '239, 68, 68'
                      }, 0.1)`,
                      color: `rgb(${
                        result.confidence > 0.9 ? '34, 197, 94' :
                        result.confidence > 0.7 ? '234, 179, 8' :
                        '239, 68, 68'
                      })`
                    }}
                  >
                    {(result.confidence * 100).toFixed(0)}% Confidence
                  </span>
                </div>
                <p className="text-gray-600">{result.description}</p>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Treatment</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-600">
                    {result.treatment.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Prevention</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-600">
                    {result.preventiveMeasures.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
};

export default PlantDiseaseDetection;