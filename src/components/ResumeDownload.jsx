import React, { useState, useRef, useEffect } from 'react';
import { Download, FileText, File } from 'lucide-react';

const ResumeDownload = () => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);
    const baseUrl = import.meta.env.BASE_URL;

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        } else {
            document.removeEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    return (
        <div ref={dropdownRef} className="resume-dropdown">
            <button
                type="button"
                className="resume-trigger"
                aria-expanded={isOpen}
                aria-haspopup="menu"
                onClick={() => setIsOpen(!isOpen)}
            >
                <Download size={16} aria-hidden="true" />
                Download Resume
            </button>

            {isOpen && (
                <div className="glass-panel resume-menu" role="menu">
                    <a href={`${baseUrl}resume.pdf`} download className="resume-menu-item" role="menuitem">
                        <FileText size={18} color="var(--accent-green)" aria-hidden="true" />
                        Download PDF
                    </a>
                    <a href={`${baseUrl}resume.docx`} download className="resume-menu-item" role="menuitem">
                        <File size={18} color="var(--accent-blue)" aria-hidden="true" />
                        Download DOCX
                    </a>
                </div>
            )}
        </div>
    );
};

export default ResumeDownload;
