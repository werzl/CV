import React from "react";

import "./DownloadPdfButton.scss";

const PDF_FILENAME = "adam_hewitt_cv";

/**
 * Opens the browser's print dialog, where the CV can be saved as a PDF.
 * The print layout comes from print.scss, so the PDF contains real,
 * selectable text and clickable links rather than a screenshot.
 */
const DownloadPdfButton = () => {
    const handleDownload = () => {
        // Browsers use the document title as the default PDF file name.
        const originalTitle = document.title;
        const restoreTitle = () => {
            document.title = originalTitle;
            window.removeEventListener("afterprint", restoreTitle);
        };

        window.addEventListener("afterprint", restoreTitle);
        document.title = PDF_FILENAME;

        window.print();
    };

    return (
        <div className="d-print-none">
            <button id="download_pdf" type="button" onClick={handleDownload}>
                <p>Download PDF</p>
            </button>
        </div>
    );
};

export default DownloadPdfButton;
