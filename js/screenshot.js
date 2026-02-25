// screenshot.js
document.addEventListener('DOMContentLoaded', () => {
    const screenshotBtn = document.getElementById('screenshot-btn');
    if (!screenshotBtn) return;

    screenshotBtn.addEventListener('click', async () => {
        // Select the title and tier list container
        const titleElement = document.getElementById('tier-list-title');
        const tierListContainer = document.getElementById('tier-list-container');

        if (!titleElement || !tierListContainer) return;

        // Change the cursor to indicate loading/processing
        document.body.style.cursor = 'wait';

        try {
            // Options for capturing
            const captureOptions = {
                backgroundColor: 'transparent',
                pixelRatio: 2 // Higher ratio makes the image sharper
            };

            // 1. Capture Title (force background to match body so it isn't transparent)
            const titleOptions = { ...captureOptions, backgroundColor: '#282a36' };

            // Un-focus title if active to clear caret
            titleElement.blur();

            // Get original inline styles
            const origPadding = titleElement.style.padding;
            const origMargin = titleElement.style.margin;
            const origBorderRadius = titleElement.style.borderRadius;
            const origColor = titleElement.style.color;
            const origClasses = titleElement.className;

            // Add padding for screenshot and temporarily remove bg-clip-text because html-to-image doesn't render it correctly
            titleElement.classList.remove('bg-clip-text', 'text-transparent', 'bg-[var(--foreground)]');
            titleElement.style.color = '#f8f8f2';
            titleElement.style.padding = '16px';
            titleElement.style.margin = '0 auto';
            titleElement.style.borderRadius = '8px 8px 0 0';

            const titleDataUrl = await htmlToImage.toPng(titleElement, titleOptions);

            // Restore styles
            titleElement.className = origClasses;
            titleElement.style.color = origColor;
            titleElement.style.padding = origPadding;
            titleElement.style.margin = origMargin;
            titleElement.style.borderRadius = origBorderRadius;

            // 2. Capture Tier List Container

            // Temporarily hide the control buttons column and remove rounded corners for the screenshot
            const origTierClasses = tierListContainer.className;
            tierListContainer.classList.remove('rounded-lg');

            // The settings column runs in flex so we can hide the last child of every tier row
            const tierRows = tierListContainer.querySelectorAll('.tier-row');
            tierRows.forEach(row => {
                if (row.children.length >= 3) {
                    row.children[2].style.display = 'none';
                }
            });

            const tierListDataUrl = await htmlToImage.toPng(tierListContainer, captureOptions);

            // Restore control buttons and rounded corners
            tierListContainer.className = origTierClasses;
            tierRows.forEach(row => {
                if (row.children.length >= 3) {
                    row.children[2].style.display = '';
                }
            });

            // 3. Load both images
            const loadImage = (src) => new Promise((resolve) => {
                const img = new Image();
                img.onload = () => resolve(img);
                img.src = src;
            });

            const titleImg = await loadImage(titleDataUrl);
            const tierListImg = await loadImage(tierListDataUrl);

            // 4. Create a combined Canvas
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');

            // Calculate dimensions (use the wider of the two for width, sum of heights + footer)
            const paddingBetween = 0;
            const footerHeight = 60; // Extra space for the footer
            const maxPixelRatioWidth = Math.max(titleImg.width, tierListImg.width);
            const canvasHeight = titleImg.height + paddingBetween + tierListImg.height + footerHeight;

            canvas.width = maxPixelRatioWidth;
            canvas.height = canvasHeight;

            // Fill background color
            ctx.fillStyle = '#282a36';
            ctx.fillRect(0, 0, maxPixelRatioWidth, canvasHeight);

            // Draw title centered horizontally at the top
            const titleX = (maxPixelRatioWidth - titleImg.width) / 2;
            ctx.drawImage(titleImg, titleX, 0);

            // Draw tier list centered horizontally below title
            const tierListX = (maxPixelRatioWidth - tierListImg.width) / 2;
            const tierListY = titleImg.height + paddingBetween;
            ctx.drawImage(tierListImg, tierListX, tierListY);

            // Draw Footer Background (current-line color: #44475a)
            ctx.fillStyle = '#44475a';
            const footerY = tierListY + tierListImg.height;
            ctx.fillRect(0, footerY, maxPixelRatioWidth, footerHeight);

            // Draw Footer Text
            ctx.fillStyle = '#6272a4'; // Use comment color for text
            ctx.font = '24px sans-serif';
            ctx.textBaseline = 'middle';

            // Text Y position (centered vertically within the footer)
            const textY = footerY + (footerHeight / 2);

            // Add some padding from the edges
            const textPadding = 30;

            // Left text
            ctx.textAlign = 'left';
            ctx.fillText('@vacuous279', textPadding, textY);

            // Right text
            ctx.textAlign = 'right';
            ctx.fillText('bibinhoxok.github.io/tier-list/', maxPixelRatioWidth - textPadding, textY);

            // 5. Convert canvas to image and download
            const mergedImageURL = canvas.toDataURL('image/png');

            const link = document.createElement('a');
            const date = new Date();
            const timestamp = `${date.getFullYear()}${(date.getMonth() + 1).toString().padStart(2, '0')}${date.getDate().toString().padStart(2, '0')}_${date.getHours().toString().padStart(2, '0')}${date.getMinutes().toString().padStart(2, '0')}`;

            link.download = `tier-list-${timestamp}.png`;
            link.href = mergedImageURL;
            link.click();

        } catch (err) {
            console.error("Error generating screenshot:", err);
            alert("Failed to capture screenshot. Check the console for more details.");
        } finally {
            // Restore cursor regardless of success/failure
            document.body.style.cursor = 'default';
        }
    });
});
