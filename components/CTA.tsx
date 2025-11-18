
import React from 'react';

const CTA: React.FC = () => {
    return (
        <section className="py-24 sm:py-32 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                 <div className="bg-white rounded-2xl p-12 text-center shadow-lg border border-gray-200 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.1),rgba(255,255,255,0))]"></div>
                    <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">Ready to Redefine User Experience in the AI Era?</h2>
                    <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                        Whether you're a designer, developer, or product professional, if you're ready to create AI-augmented interfaces, this is your moment.
                    </p>
                    <div className="mt-8">
                        <a href="https://form.typeform.com/to/Qy3JMSDJ" className="relative inline-block px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 transition-transform hover:scale-105 shadow-lg shadow-green-500/20">
                           Apply Now
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CTA;