// app/frontend/src/components/ImageSlider.jsx

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ImageSlider = () => {
    const [images, setImages] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const intervalTime = 3000; // 3 segundos

    // 1. Fetch das imagens do Backend
    useEffect(() => {
        const fetchImages = async () => {
            try {
                // Busca todos os produtos
                const response = await fetch('/api/products');
                if (!response.ok) {
                    throw new Error('Falha ao buscar produtos para o slider.');
                }
                const products = await response.json();
                
                // Extrai a primeira imagem de cada produto com imagens válidas
                const sliderUrls = products
                    .map(p => p.images ? p.images.split('|')[0] : null)
                    .filter(url => url !== null);
                
                // Se houver imagens, atualiza o estado
                if (sliderUrls.length > 0) {
                    setImages(sliderUrls);
                }
            } catch (error) {
                console.error("Erro ao carregar imagens do slider:", error);
                // Define imagens de fallback se o fetch falhar
                setImages([
                    "https://via.placeholder.com/1200x400/1e293b/FFFFFF?text=Slide+1",
                    "https://via.placeholder.com/1200x400/312e81/FFFFFF?text=Slide+2",
                    "https://via.placeholder.com/1200x400/1d4ed8/FFFFFF?text=Slide+3"
                ]);
            }
        };

        fetchImages();
    }, []);

    // 2. Lógica de troca automática (Carrossel)
    useEffect(() => {
        if (images.length === 0) return;

        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => 
                (prevIndex + 1) % images.length
            );
        }, intervalTime);

        // Limpa o intervalo quando o componente for desmontado
        return () => clearInterval(interval);
    }, [images, intervalTime]);

    // Lógica para navegação manual
    const nextSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) => 
            (prevIndex - 1 + images.length) % images.length
        );
    };

    if (images.length === 0) {
        return <div className="text-center p-8">Carregando Carrossel...</div>;
    }

    return (
        <div className="relative w-full overflow-hidden rounded-lg shadow-xl mx-auto max-w-7xl">
            {/* Imagem Principal */}
            <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
                {images.map((url, index) => (
                    <img 
                        key={index} 
                        src={url} 
                        alt={`Slide ${index + 1}`} 
                        className="min-w-full h-96 object-cover" 
                    />
                ))}
            </div>

            {/* Botões de Navegação (Chevrons) */}
            <button
                onClick={prevSlide}
                className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-gray-900 bg-opacity-50 text-white p-3 rounded-r-lg hover:bg-opacity-75 transition duration-300 z-10"
            >
                <ChevronLeft size={30} />
            </button>
            <button
                onClick={nextSlide}
                className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-gray-900 bg-opacity-50 text-white p-3 rounded-l-lg hover:bg-opacity-75 transition duration-300 z-10"
            >
                <ChevronRight size={30} />
            </button>
            
            {/* Indicadores (Dots) */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {images.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                            index === currentIndex ? 'bg-indigo-500' : 'bg-gray-400 hover:bg-gray-200'
                        }`}
                        aria-label={`Ir para o slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default ImageSlider;