const VOLTAGE = 230;
const THRESHOLD_HEAVY = 5;
const THRESHOLD_CRITICAL = 15;

let appliances = [];

// DOM Elements
const applianceForm = document.getElementById('applianceForm');
const applianceList = document.getElementById('applianceList');
const totalAmpsEl = document.getElementById('totalAmps');
const safetyStatusEl = document.getElementById('safetyStatus');
const statusTextEl = document.getElementById('statusText');
const statusIconEl = document.getElementById('statusIcon');
const overloadWarningEl = document.getElementById('overloadWarning');
const applianceCountEl = document.getElementById('applianceCount');
const emptyStateEl = document.getElementById('emptyState');

/**
 * Update the UI with calculated values and status
 */
function updateUI() {
    let totalWatts = appliances.reduce((sum, item) => sum + item.power, 0);
    let totalAmps = totalWatts / VOLTAGE;

    // Update display
    totalAmpsEl.textContent = totalAmps.toFixed(2);
    applianceCountEl.textContent = appliances.length;

    // Update Status Logic
    updateSafetyStatus(totalAmps);

    // Update Table
    renderTable();

    // Toggle empty state
    if (appliances.length === 0) {
        emptyStateEl.classList.remove('hidden');
    } else {
        emptyStateEl.classList.add('hidden');
    }
}

/**
 * Handle safety status levels and styling
 * @param {number} amps 
 */
function updateSafetyStatus(amps) {
    // Reset classes
    safetyStatusEl.className = 'safety-status';
    overloadWarningEl.classList.add('hidden');

    if (amps < THRESHOLD_HEAVY) {
        // Safe Status
        safetyStatusEl.classList.add('status-safe');
        statusTextEl.textContent = 'Status: Safe';
        statusIconEl.setAttribute('data-lucide', 'shield-check');
    } else if (amps >= THRESHOLD_HEAVY && amps <= THRESHOLD_CRITICAL) {
        // Heavy Load Status
        safetyStatusEl.classList.add('status-heavy');
        statusTextEl.textContent = 'Status: Heavy Load';
        statusIconEl.setAttribute('data-lucide', 'battery-medium');
    } else {
        // Critical Overload Status
        safetyStatusEl.classList.add('status-critical');
        statusTextEl.textContent = 'CRITICAL: OVERLOAD';
        statusIconEl.setAttribute('data-lucide', 'alert-octagon');
        overloadWarningEl.classList.remove('hidden');
    }

    // Refresh icons
    if (window.lucide) {
        lucide.createIcons();
    }
}

/**
 * Render the appliances table
 */
function renderTable() {
    applianceList.innerHTML = '';

    appliances.forEach((item, index) => {
        const current = (item.power / VOLTAGE).toFixed(2);
        const tr = document.createElement('tr');

        tr.innerHTML = `
            <td><strong>${item.name}</strong></td>
            <td>${item.power} W</td>
            <td>${current} A</td>
            <td>
                <button class="btn-delete" onclick="removeAppliance(${index})" title="Remove">
                    <i data-lucide="trash-2" style="width: 18px; height: 18px;"></i>
                </button>
            </td>
        `;
        applianceList.appendChild(tr);
    });

    if (window.lucide) {
        lucide.createIcons();
    }
}

/**
 * Add an appliance to the list
 */
applianceForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('applianceName');
    const powerInput = document.getElementById('powerRating');

    const app = {
        name: nameInput.value,
        power: parseFloat(powerInput.value)
    };

    appliances.push(app);

    // Reset form
    nameInput.value = '';
    powerInput.value = '';
    nameInput.focus();

    updateUI();
});

/**
 * Remove appliance by index
 * @param {number} index 
 */
function removeAppliance(index) {
    appliances.splice(index, 1);
    updateUI();
}

// Global scope for onclick attribute
window.removeAppliance = removeAppliance;

// Initial UI update
updateUI();
