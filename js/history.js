

function initHistory() {
    if (typeof getTierListData !== 'function') return;
    const initialState = JSON.stringify(getTierListData());
    stateHistory.push(initialState);
    currentStateIndex = 0;
    updateUndoRedoButtons();
}

window.pushStateToHistory = function (dataStr) {
    if (window.isHistoryAction) return;

    // Check if state actually changed
    if (currentStateIndex >= 0 && stateHistory[currentStateIndex] === dataStr) return;

    // Clear redo path
    stateHistory = stateHistory.slice(0, currentStateIndex + 1);

    stateHistory.push(dataStr);

    if (stateHistory.length > maxHistory) {
        stateHistory.shift();
    } else {
        currentStateIndex++;
    }

    updateUndoRedoButtons();
};

function handleUndo() {
    if (currentStateIndex > 0) {
        window.isHistoryAction = true;

        // Cancel any pending saves
        if (typeof debouncedSave !== 'undefined' && debouncedSave.cancel) {
            debouncedSave.cancel();
        }

        currentStateIndex--;
        const stateToLoad = JSON.parse(stateHistory[currentStateIndex]);

        if (typeof loadFromJSON === 'function') {
            loadFromJSON(stateToLoad);
            // Manually sync localStorage
            if (typeof CACHE_KEY !== 'undefined') {
                localStorage.setItem(CACHE_KEY, stateHistory[currentStateIndex]);
            }
        }

        updateUndoRedoButtons();

        // Re-enable tracking after a short delay
        setTimeout(() => {
            window.isHistoryAction = false;
        }, 100);
    }
}

function handleRedo() {
    if (currentStateIndex < stateHistory.length - 1) {
        window.isHistoryAction = true;

        // Cancel any pending saves
        if (typeof debouncedSave !== 'undefined' && debouncedSave.cancel) {
            debouncedSave.cancel();
        }

        currentStateIndex++;
        const stateToLoad = JSON.parse(stateHistory[currentStateIndex]);

        if (typeof loadFromJSON === 'function') {
            loadFromJSON(stateToLoad);
            // Manually sync localStorage
            if (typeof CACHE_KEY !== 'undefined') {
                localStorage.setItem(CACHE_KEY, stateHistory[currentStateIndex]);
            }
        }

        updateUndoRedoButtons();

        // Re-enable tracking after a short delay
        setTimeout(() => {
            window.isHistoryAction = false;
        }, 100);
    }
}

function updateUndoRedoButtons() {
    if (typeof undoBtn !== 'undefined' && undoBtn) {
        undoBtn.disabled = currentStateIndex <= 0;
    }
    if (typeof redoBtn !== 'undefined' && redoBtn) {
        redoBtn.disabled = currentStateIndex >= stateHistory.length - 1;
    }
}

// Add event listeners
if (typeof undoBtn !== 'undefined' && undoBtn) {
    undoBtn.addEventListener('click', handleUndo);
}
if (typeof redoBtn !== 'undefined' && redoBtn) {
    redoBtn.addEventListener('click', handleRedo);
}

// Keyboard shorts for undo/redo
document.addEventListener('keydown', (e) => {
    // Check if we are typing in an input or contenteditable
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable) {
        return; // Let default browser undo/redo handle text editing
    }

    if (e.ctrlKey && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
            handleRedo();
        } else {
            handleUndo();
        }
    } else if (e.ctrlKey && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        handleRedo();
    }
});

// Ensure first state is captured
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initHistory, 200);
});
