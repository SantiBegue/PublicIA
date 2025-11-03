
import React from 'react';

interface AnalysisSectionProps {
    title: string;
    children: React.ReactNode;
}

export const AnalysisSection: React.FC<AnalysisSectionProps> = ({ title, children }) => {
    return (
        <div className="border-t border-gray-200 pt-6">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">{title}</h4>
            <div className="pl-2">
                {children}
            </div>
        </div>
    );
};
