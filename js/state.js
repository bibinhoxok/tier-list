// DOM Elements
const bank = document.getElementById('bank')
const tempBank = document.getElementById('temp-bank')
const imageUpload = document.getElementById('image-upload')
const addExampleBtn = document.getElementById('add-example-btn')
const tierListContainer = document.getElementById('tier-list-container')
const exportBtn = document.getElementById('export-btn')
const importUpload = document.getElementById('import-upload')
const resetBoardBtn = document.getElementById('reset-board-btn')
const tierListTitle = document.getElementById('tier-list-title')
const moveSelectedToBankBtn = document.getElementById('move-selected-to-bank-btn')
const moveSelectedToTempBankBtn = document.getElementById('move-selected-to-temp-bank-btn')
const tempBankControls = document.getElementById('temp-bank-controls')
const undoBtn = document.getElementById('undo-btn')
const redoBtn = document.getElementById('redo-btn')
const moveSelectedToBankDivider = document.getElementById('move-selected-to-bank-divider')

// Panel elements
const emptyPanelMsg = document.getElementById('empty-panel-msg')
const selectedItemView = document.getElementById('selected-item-view')
const selectedItemPreview = document.getElementById('selected-item-preview')
const itemTitleInput = document.getElementById('item-title-input')
const itemNoteInput = document.getElementById('item-note-input')
const closePanelBtn = document.getElementById('close-panel-btn')

// Global State
let draggedElements = []
let draggedTier = null
let selectedElements = []

// History State
window.isHistoryAction = false
const maxHistory = 50
let stateHistory = []
let currentStateIndex = -1

// Cache State
const CACHE_KEY = 'tierListMakerState'

// Item State
let numExamples = 1

// UI Configuration
const Z_INDEX = {
    SELECTED_ITEM: 'z-10',
    TIER_PALETTE: 'z-[100]'
}

const tierColors = ['bg-[var(--red)]', 'bg-[var(--orange)]', 'bg-[var(--yellow)]', 'bg-[var(--green)]', 'bg-[var(--cyan)]', 'bg-[var(--purple)]', 'bg-[var(--pink)]', 'bg-[var(--comment)]']
