// Setup drop zone for the bank initially
setupDropZone(bank)
setupDropZone(tempBank)

// Try to load from local storage
const loadedFromCache = typeof loadFromLocalStorage === 'function' ? loadFromLocalStorage() : false;

if (!loadedFromCache) {
    // Initialize default tiers only if no cache loaded
    const defaultTiers = [
        { name: 'S', color: 'bg-[var(--red)]' },
        { name: 'A', color: 'bg-[var(--orange)]' },
        { name: 'B', color: 'bg-[var(--yellow)]' },
        { name: 'C', color: 'bg-[var(--green)]' },
        { name: 'D', color: 'bg-[var(--cyan)]' }
    ]

    defaultTiers.forEach(t => {
        tierListContainer.appendChild(createTier(t.name, t.color))
    })

    if (tierListTitle) {
        tierListTitle.textContent = 'Tier List Maker (edit title here)'
    }
}

// Start watching for changes to auto-save
if (typeof setupAutoSave === 'function') {
    setupAutoSave();
}

// Reset board functionality
if (resetBoardBtn) {
    resetBoardBtn.addEventListener('click', () => {
        const tierItems = document.querySelectorAll('.tier-row .draggable-item')
        tierItems.forEach(item => bank.appendChild(item))
    })
}

// Deselect when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.draggable-item') && !e.target.closest('#item-details-panel')) {
        if (typeof deselectAll === 'function') {
            deselectAll()
        }
    }
})

// Prevent line breaks and tabs in contenteditable elements
document.addEventListener('keydown', (e) => {
    const editable = e.target.closest ? e.target.closest('[contenteditable]') : null;
    if (editable) {
        if (e.key === 'Enter') {
            e.preventDefault()
            editable.blur()
        }
    }
})

document.addEventListener('paste', (e) => {
    const editable = e.target.closest ? e.target.closest('[contenteditable]') : null;
    if (editable) {
        e.preventDefault()
        const text = (e.clipboardData || window.clipboardData).getData('text/plain')
        const cleanText = text.replace(/[\r\n\t]+/g, ' ')
        document.execCommand('insertText', false, cleanText)
    }
})

// Render all initial Lucide icons
lucide.createIcons()
