import React from 'react';
import { Download } from 'lucide-react';

const ResumeDownload = () => {
    const baseUrl = import.meta.env.BASE_URL;

    return (
        <a
            href={`${baseUrl}resume.pdf`}
            download="Vinay_Kalangi_Resume.pdf"
            className="resume-trigger"
        >
            <Download size={16} aria-hidden="true" />
            Download Resume
        </a>
    );
};

export default ResumeDownload;
