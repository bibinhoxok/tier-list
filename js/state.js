// DOM Elements
const bank = document.getElementById('bank')
const imageUpload = document.getElementById('image-upload')
const addExampleBtn = document.getElementById('add-example-btn')
const tierListContainer = document.getElementById('tier-list-container')
const exportBtn = document.getElementById('export-btn')
const importUpload = document.getElementById('import-upload')
const resetBoardBtn = document.getElementById('reset-board-btn')
const tierListTitle = document.getElementById('tier-list-title')
const moveSelectedToBankBtn = document.getElementById('move-selected-to-bank-btn')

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

// UI Configuration
const Z_INDEX = {
    SELECTED_ITEM: 'z-10',
    TIER_PALETTE: 'z-[100]'
}

const tierColors = ['bg-[var(--red)]', 'bg-[var(--orange)]', 'bg-[var(--yellow)]', 'bg-[var(--green)]', 'bg-[var(--cyan)]', 'bg-[var(--purple)]', 'bg-[var(--pink)]', 'bg-[var(--comment)]']
