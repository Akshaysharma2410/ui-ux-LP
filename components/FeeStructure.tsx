
import React from 'react';

const feeData = [
    { item: 'Application Token', upfront: '₹5000 (non-refundable, adjustable)', emi: '₹5000 (non-refundable, adjustable)' },
    { item: 'Bridge Course Fee', upfront: '₹29,000 (waived off with enrollment)', emi: '₹29,000 (waived off with enrollment)' },
    { item: 'Certification Fee', upfront: '₹84,000 + GST (18%)*', emi: '₹84,000 + GST (18%) (via 6, 9, 12, 24 & 36-month EMIs)*' },
];

const total = { upfront: '₹84,000 + GST', emi: '₹84,000 + GST' };

const FeeStructure: React.FC = () => {
    return (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">Fee Structure</h2>
            </div>
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-md">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-50 border-b border-gray-200">
                            <th className="p-5 font-semibold text-gray-600"></th>
                            <th className="p-5 font-semibold text-gray-600">Upfront Payment</th>
                            <th className="p-5 font-semibold text-gray-600">EMI Plan (via NBFC Partners)</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {feeData.map((row, index) => (
                            <tr key={index}>
                                <td className="p-5 font-semibold text-gray-900">{row.item}</td>
                                <td className="p-5 text-gray-600">{row.upfront}</td>
                                <td className="p-5 text-gray-600">{row.emi}</td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot>
                         <tr className="bg-green-50 font-bold">
                            <td className="p-5 text-green-800">Total</td>
                            <td className="p-5 text-green-800">{total.upfront}</td>
                            <td className="p-5 text-green-800">{total.emi}</td>
                        </tr>
                    </tfoot>
                </table>
            </div>
            <div className="mt-8 text-sm text-gray-500 space-y-2">
                <p>1. An additional ₹10,000 will be applicable if you opt for the Bigboxx Academy Campus Immersion (Optional).</p>
                <p>2. Deserving candidates opting for the upfront payment plan may be eligible for a scholarship of up to ₹9,000.</p>
                <p>3. The EMI amount varies depending on the chosen tenure.</p>
            </div>
        </section>
    );
};

export default FeeStructure;