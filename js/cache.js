

function debounce(func, wait) {
    let timeout;
    function executedFunction(...args) {
        if (window.isHistoryAction) return;
        const later = () => {
            clearTimeout(timeout);
            if (window.isHistoryAction) return;
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    }
    executedFunction.cancel = () => clearTimeout(timeout);
    return executedFunction;
}

function saveToLocalStorage() {
    if (typeof getTierListData === 'function') {
        const data = getTierListData();
        localStorage.setItem(CACHE_KEY, JSON.stringify(data));
        if (typeof window.pushStateToHistory === 'function') {
            window.pushStateToHistory(JSON.stringify(data));
        }
    }
}

const debouncedSave = debounce(saveToLocalStorage, 500);

function loadFromLocalStorage() {
    const cachedData = localStorage.getItem(CACHE_KEY);
    if (cachedData) {
        try {
            const data = JSON.parse(cachedData);
            if (typeof loadFromJSON === 'function') {
                loadFromJSON(data);
                return true; // Successfully loaded
            }
        } catch (e) {
            console.error("Failed to load tier list from cache:", e);
        }
    }
    return false; // Not loaded
}

// Function to set up automatic saving using MutationObserver
function setupAutoSave() {
    const observer = new MutationObserver(() => {
        if (window.isHistoryAction) return;
        debouncedSave();
    });

    const observerOptions = {
        childList: true,
        subtree: true,
        attributes: true,
        characterData: true
    };

    if (tierListContainer) observer.observe(tierListContainer, observerOptions);
    if (bank) observer.observe(bank, observerOptions);
    if (tierListTitle) observer.observe(tierListTitle, observerOptions);
}
