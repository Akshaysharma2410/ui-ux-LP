
import React, { useState } from 'react';
import { PlayCircleIcon } from './icons';

const VideoModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    return (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="relative bg-black rounded-lg shadow-2xl w-full max-w-4xl aspect-video" onClick={(e) => e.stopPropagation()}>
                <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.youtube.com/embed/d_h-a2GjS5k?autoplay=1&rel=0"
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                ></iframe>
                <button onClick={onClose} className="absolute -top-4 -right-4 h-10 w-10 bg-white rounded-full text-gray-800 flex items-center justify-center text-2xl font-bold hover:bg-gray-200 transition-colors z-10">&times;</button>
            </div>
        </div>
    );
};

const VideoSection: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <section className="bg-gray-50 py-24 sm:py-32">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl group cursor-pointer" onClick={() => setIsModalOpen(true)}>
                        <img src="https://i.imgur.com/nJgqL0o.jpg" alt="Leadership council video thumbnail" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            <button className="text-white/80 hover:text-white transition-all duration-300 group-hover:scale-110">
                                <span className="absolute h-24 w-24 bg-green-500/20 rounded-full animate-ping"></span>
                                <PlayCircleIcon className="relative w-24 h-24 text-green-500" />
                            </button>
                        </div>
                    </div>
                </div>
            </section>
            {isModalOpen && <VideoModal onClose={() => setIsModalOpen(false)} />}
        </>
    )
}

export default VideoSection;