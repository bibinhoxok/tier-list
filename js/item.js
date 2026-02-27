function createDraggableItem(srcOrText, isText = false, title = '', bgColor = null, note = '', target = bank) {
    const el = document.createElement('div')
    el.className = 'draggable-item cursor-grab active:cursor-grabbing transition-transform duration-100 ease-out select-none rounded bg-[var(--background-tertiary)] flex items-center justify-center text-[var(--foreground)] font-bold [&.dragging]:opacity-50 [&.dragging]:scale-105 shrink-0'
    el.setAttribute('draggable', 'true')

    const itemTitle = isText ? srcOrText : (title || 'Image Item')
    el.dataset.title = itemTitle
    el.title = itemTitle
    el.dataset.isText = isText
    if (note) el.dataset.note = note

    if (isText) {
        el.classList.add('w-[80px]', 'h-[80px]')
        el.textContent = srcOrText
        el.style.backgroundColor = bgColor || `hsl(${Math.random() * 360}, 70%, 50%)`
        el.style.justifyContent = 'center'
    } else {
        const img = document.createElement('img')
        img.src = srcOrText
        img.className = 'max-w-[160px] max-h-[80px] w-auto h-auto rounded pointer-events-none block'
        el.appendChild(img)
    }

    addDragEvents(el)
    if (target) {
        target.appendChild(el)
    }
    return el
}

// Handle File Uploads
imageUpload.addEventListener('change', (e) => {
    const files = e.target.files
    for (let file of files) {
        if (file.type.startsWith('image/')) {
            const reader = new FileReader()
            reader.onload = (event) => {
                const img = new Image()
                img.onload = () => {
                    const MAX_WIDTH = 300
                    const MAX_HEIGHT = 300
                    let width = img.width
                    let height = img.height

                    if (width > height) {
                        if (width > MAX_WIDTH) {
                            height = Math.round(height * (MAX_WIDTH / width))
                            width = MAX_WIDTH
                        }
                    } else {
                        if (height > MAX_HEIGHT) {
                            width = Math.round(width * (MAX_HEIGHT / height))
                            height = MAX_HEIGHT
                        }
                    }

                    const canvas = document.createElement('canvas')
                    canvas.width = width
                    canvas.height = height

                    const ctx = canvas.getContext('2d')
                    ctx.drawImage(img, 0, 0, width, height)

                    // Compress the image to webp with 0.8 quality
                    const dataUrl = canvas.toDataURL('image/webp', 0.8)
                    createDraggableItem(dataUrl, false, file.name)
                }
                img.src = event.target.result
            }
            reader.readAsDataURL(file)
        }
    }
    imageUpload.value = ''
})

// Add example items

addExampleBtn.addEventListener('click', async () => {
    const hasItems = document.querySelectorAll('.draggable-item').length > 0;

    if (!hasItems) {
        try {
            const response = await fetch('./data/tier-list-maker_sample-tier-list_2026-02-25_13-53-55.json');
            if (response.ok) {
                const data = await response.json();
                if (typeof loadFromJSON === 'function') {
                    loadFromJSON(data);
                    return;
                }
            }
        } catch (err) {
            console.error('Failed to load example data:', err);
        }
    }

    for (let i = 0; i < 5; i++) {
        createDraggableItem(`Item ${numExamples++}`, true)
    }
})
