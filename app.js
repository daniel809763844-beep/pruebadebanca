// ===== CONSTANTS AND CONFIGURATION =====
const LOTERIAS = [
    'NACIONAL NOCHE', 'NACIONAL MD', 'LEIDSA', 'REAL', 'LOTEKA',
    'NEW YORK TARDE', 'NEW YORK NOCHE', 'PRIMERA 12 PM', 'FLORIDA AM',
    'FLORIDA PM', 'LA SUERTE', 'LOTEDOM', 'ANGILA 1 PM', 'ANGILA 6 PM',
    'ANGILA 9 PM', 'ANGILA 10 AM', 'PRIMERA 8 PM', 'LA SUERTE 6 PM'
];

const DEFAULT_ABBREVIATIONS = {
    'NACIONAL NOCHE': 'N',
    'NACIONAL MD': 'MD',
    'LEIDSA': 'L',
    'REAL': 'R',
    'LOTEKA': 'K',
    'NEW YORK TARDE': 'NYT',
    'NEW YORK NOCHE': 'NYN',
    'PRIMERA 12 PM': '12',
    'FLORIDA AM': 'FA',
    'FLORIDA PM': 'FP',
    'LA SUERTE': 'S',
    'LOTEDOM': 'D',
    'ANGILA 1 PM': 'A1',
    'ANGILA 6 PM': 'A6',
    'ANGILA 9 PM': 'A9',
    'ANGILA 10 AM': 'A10',
    'PRIMERA 8 PM': '8',
    'LA SUERTE 6 PM': 'S6'
};

const DEFAULT_CLOSING_TIMES = {
    'NACIONAL NOCHE': '20:00',
    'NACIONAL MD': '12:30',
    'LEIDSA': '20:00',
    'REAL': '20:00',
    'LOTEKA': '20:00',
    'NEW YORK TARDE': '14:00',
    'NEW YORK NOCHE': '20:00',
    'PRIMERA 12 PM': '12:00',
    'FLORIDA AM': '12:00',
    'FLORIDA PM': '18:00',
    'LA SUERTE': '17:00',
    'LOTEDOM': '20:00',
    'ANGILA 1 PM': '13:00',
    'ANGILA 6 PM': '18:00',
    'ANGILA 9 PM': '21:00',
    'ANGILA 10 AM': '10:00',
    'PRIMERA 8 PM': '20:00',
    'LA SUERTE 6 PM': '18:00'
};

// Usuarios del sistema
const USERS = {
    'admin': {
        password: 'daniel101525',
        role: 'admin',
        name: 'Administrador'
    },
    'vendedor': {
        password: 'vendedor123',
        role: 'user',
        name: 'Vendedor'
    }
};

// ===== APPLICATION STATE =====
class LotteryApp {
    constructor() {
        this.currentEntries = [];
        this.salesHistory = [];
        this.deletedTickets = [];
        this.betType = 'simple';
        this.numberLimits = {};
        this.paleLimits = {};
        this.favorites = [];
        this.salesChart = null;
        this.soundEnabled = true;
        this.keypadEnabled = true;
        this.isAuthenticated = false;
        this.currentUser = null;
        this.notifications = [];
        this.isOnline = navigator.onLine;
        this.selectedLoterias = [];
        this.lotteryAbbreviations = { ...DEFAULT_ABBREVIATIONS };
        this.lotteryClosingTimes = { ...DEFAULT_CLOSING_TIMES };
        this.lastResetDate = null;
        
        this.settings = {
            shopName: 'Mi Lotería Premium',
            shopAddress: 'Calle Principal #123',
            shopPhone: '(809) 123-4567',
            shopRNC: '123456789',
            defaultValue: 1,
            printerType: 'thermal',
            autoPrint: true,
            soundNotifications: true,
            maxBetAmount: 30,
            maxPaleAmount: 30,
            darkMode: false,
            enableKeypad: true,
            autoBackup: true,
            enableNotifications: true,
            ticketFontSize: 30,
            ticketFormat: 'abbreviated'
        };

        this.elements = this.cacheElements();
        this.init();
    }

    // ===== ELEMENT CACHING =====
    cacheElements() {
        return {
            // Vender tab
            nNumero: document.getElementById('n_numero'),
            nNumero1: document.getElementById('n_numero1'),
            nNumero2: document.getElementById('n_numero2'),
            nLoteriaToggle: document.getElementById('n_loteria_toggle'),
            lotteryDropdown: document.getElementById('lottery_dropdown'),
            lotteryCheckboxes: document.getElementById('lottery_checkboxes'),
            selectedLoteriaText: document.getElementById('selected_loteria_text'),
            selectedLoteriasDisplay: document.getElementById('selected_loterias_display'),
            selectAllLoterias: document.getElementById('select_all_loterias'),
            lotteryClosedIndicator: document.getElementById('lottery_closed_indicator'),
            nValor: document.getElementById('n_valor'),
            entriesTable: document.querySelector('#entries_table tbody'),
            currentTotal: document.getElementById('current_total'),
            entriesCount: document.getElementById('entries_count'),
            quickNumbers: document.getElementById('quickNumbers'),
            simpleNumberInput: document.getElementById('simple_number_input'),
            paleNumberInput: document.getElementById('pale_number_input'),
            numberLimitIndicator: document.getElementById('number_limit_indicator'),
            paleLimitIndicator: document.getElementById('pale_limit_indicator'),
            favoritesList: document.getElementById('favoritesList'),
            addToFavorites: document.getElementById('add_to_favorites'),

            // Historial tab
            filterDate: document.getElementById('filter_date'),
            filterLoteria: document.getElementById('filter_loteria'),
            historyList: document.getElementById('history_list'),
            historySearch: document.getElementById('historySearch'),

            // Cuadre tab
            balanceStartDate: document.getElementById('balance_start_date'),
            balanceEndDate: document.getElementById('balance_end_date'),
            balanceTotal: document.getElementById('balance_total'),
            balanceTickets: document.getElementById('balance_tickets'),
            balanceDeleted: document.getElementById('balance_deleted'),
            balanceTable: document.querySelector('#balance_table tbody'),

            // Estadísticas tab
            statsPeriod: document.getElementById('stats_period'),
            customDates: document.getElementById('custom_dates'),
            statsCustomDate: document.getElementById('stats_custom_date'),
            topNumbers: document.getElementById('top_numbers'),
            topLoterias: document.getElementById('top_loterias'),
            salesChart: document.getElementById('salesChart'),

            // Configuración tab
            configTabsContainer: document.getElementById('configTabsContainer'),
            configContent: document.getElementById('configContent'),
            configProtectedContent: document.getElementById('configProtectedContent'),

            // General
            todaySales: document.getElementById('todaySales'),
            todayTickets: document.getElementById('todayTickets'),
            weekSales: document.getElementById('weekSales'),
            monthSales: document.getElementById('monthSales'),
            soundToggle: document.getElementById('soundToggle'),
            themeToggleBtn: document.getElementById('themeToggleBtn'),
            offlineIndicator: document.getElementById('offlineIndicator'),
            backupStatus: document.getElementById('backupStatus'),
            notificationBadge: document.getElementById('notificationBadge'),
            currentUser: document.getElementById('currentUser'),
            configLockIcon: document.getElementById('configLockIcon'),
            loadingSpinner: document.getElementById('loadingSpinner'),

            // Authentication
            loginMenuItem: document.getElementById('loginMenuItem'),
            profileSettings: document.getElementById('profileSettings'),
            changePassword: document.getElementById('changePassword'),
            logoutDivider: document.getElementById('logoutDivider'),
            logout: document.getElementById('logout'),
            loginForm: document.getElementById('loginForm'),
            authModal: document.getElementById('authModal'),
            loginFromConfig: document.getElementById('loginFromConfig')
        };
    }

    // ===== INITIALIZATION =====
    async init() {
        try {
            this.showLoading();
            
            // Check authentication
            this.checkAuthentication();
            
            // Initialize components
            await this.initializeComponents();
            
            // Load data
            await this.loadData();
            
            // Setup event listeners
            this.setupEventListeners();
            
            // Initialize UI
            this.initializeUI();
            
            this.hideLoading();
            this.showToast('Sistema inicializado correctamente', 'success');
        } catch (error) {
            console.error('Error initializing app:', error);
            this.hideLoading();
            this.showToast('Error al inicializar el sistema', 'danger');
        }
    }

    async initializeComponents() {
        this.initializeLoterias();
        this.initializeKeypad();
        this.initializeBetTypeToggle();
        this.initializeTheme();
        this.initializeKeyboardShortcuts();
        this.initializeNumericInputs();
        this.initializeOnlineStatus();
        this.initializeNotifications();
        this.initializeLotterySelection();
        this.initializeAuthentication();
    }

    async loadData() {
        this.loadSettings();
        this.loadNumberLimits();
        this.loadSalesHistory();
        this.loadDeletedTickets();
        this.loadFavorites();
        this.loadLotteryConfig();
    }

    initializeUI() {
        // Set today's date as default filter
        const today = new Date();
        if (this.elements.filterDate) {
            this.elements.filterDate.value = this.formatDateForInput(today);
        }

        // Set default dates for balance (last 7 days)
        const endDate = new Date();
        const startDate = new Date();
        startDate.setDate(endDate.getDate() - 7);
        
        if (this.elements.balanceStartDate) {
            this.elements.balanceStartDate.value = this.formatDateForInput(startDate);
        }
        if (this.elements.balanceEndDate) {
            this.elements.balanceEndDate.value = this.formatDateForInput(endDate);
        }

        // Check for closed lotteries
        this.checkClosedLotteries();
        
        // Check and reset daily limits
        this.checkAndResetDailyLimits();
        
        // Update stats and render entries
        this.updateStats();
        this.renderEntries();
    }

    // ===== AUTHENTICATION SYSTEM =====
    initializeAuthentication() {
        // Login form submission
        if (this.elements.loginForm) {
            this.elements.loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }

        // Logout functionality
        if (this.elements.logout) {
            this.elements.logout.addEventListener('click', () => {
                this.handleLogout();
            });
        }

        // Login from config button
        if (this.elements.loginFromConfig) {
            this.elements.loginFromConfig.addEventListener('click', () => {
                this.showLoginForm();
            });
        }
    }

    handleLogin() {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const rememberMe = document.getElementById('rememberMe').checked;

        if (!username || !password) {
            this.showToast('Por favor complete todos los campos', 'warning');
            return;
        }

        // Check credentials
        if (USERS[username] && USERS[username].password === password) {
            this.currentUser = {
                username: username,
                role: USERS[username].role,
                name: USERS[username].name
            };
            
            this.isAuthenticated = true;
            
            // Save to localStorage if remember me is checked
            if (rememberMe) {
                localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
            }
            
            // Update UI
            this.updateAuthUI();
            
            // Close modal
            const authModal = bootstrap.Modal.getInstance(this.elements.authModal);
            if (authModal) {
                authModal.hide();
            }
            
            this.showToast(`Bienvenido, ${this.currentUser.name}`, 'success');
            
            // Load configuration if user is admin
            if (this.currentUser.role === 'admin') {
                this.loadConfigurationContent();
            }
        } else {
            this.showToast('Usuario o contraseña incorrectos', 'danger');
        }
    }

    handleLogout() {
        if (confirm('¿Está seguro de que desea cerrar sesión?')) {
            this.currentUser = null;
            this.isAuthenticated = false;
            
            // Remove from localStorage
            localStorage.removeItem('currentUser');
            
            // Update UI
            this.updateAuthUI();
            
            // Hide configuration content
            this.hideConfigurationContent();
            
            this.showToast('Sesión cerrada correctamente', 'info');
        }
    }

    checkAuthentication() {
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.isAuthenticated = true;
            this.updateAuthUI();
            
            // Load configuration if user is admin
            if (this.currentUser.role === 'admin') {
                this.loadConfigurationContent();
            }
        }
    }

    updateAuthUI() {
        if (this.isAuthenticated && this.currentUser) {
            // Update user display
            if (this.elements.currentUser) {
                this.elements.currentUser.textContent = this.currentUser.name;
            }
            
            // Update dropdown menu
            if (this.elements.loginMenuItem) {
                this.elements.loginMenuItem.style.display = 'none';
            }
            if (this.elements.profileSettings) {
                this.elements.profileSettings.style.display = 'block';
            }
            if (this.elements.changePassword) {
                this.elements.changePassword.style.display = 'block';
            }
            if (this.elements.logoutDivider) {
                this.elements.logoutDivider.style.display = 'block';
            }
            if (this.elements.logout) {
                this.elements.logout.style.display = 'block';
            }
            
            // Update config tab
            if (this.elements.configLockIcon) {
                this.elements.configLockIcon.style.display = 'none';
            }
            
        } else {
            // Guest user
            if (this.elements.currentUser) {
                this.elements.currentUser.textContent = 'Invitado';
            }
            
            // Update dropdown menu
            if (this.elements.loginMenuItem) {
                this.elements.loginMenuItem.style.display = 'block';
            }
            if (this.elements.profileSettings) {
                this.elements.profileSettings.style.display = 'none';
            }
            if (this.elements.changePassword) {
                this.elements.changePassword.style.display = 'none';
            }
            if (this.elements.logoutDivider) {
                this.elements.logoutDivider.style.display = 'none';
            }
            if (this.elements.logout) {
                this.elements.logout.style.display = 'none';
            }
            
            // Update config tab
            if (this.elements.configLockIcon) {
                this.elements.configLockIcon.style.display = 'inline';
            }
        }
    }

    showLoginForm() {
        const authModal = new bootstrap.Modal(document.getElementById('authModal'));
        authModal.show();
    }

    // ===== CONFIGURATION MANAGEMENT =====
    loadConfigurationContent() {
        if (!this.isAuthenticated || this.currentUser.role !== 'admin') {
            this.hideConfigurationContent();
            return;
        }

        // Show configuration content
        if (this.elements.configProtectedContent) {
            this.elements.configProtectedContent.style.display = 'none';
        }
        if (this.elements.configContent) {
            this.elements.configContent.style.display = 'block';
        }

        // Load configuration tabs
        this.renderConfigurationTabs();
    }

    hideConfigurationContent() {
        if (this.elements.configProtectedContent) {
            this.elements.configProtectedContent.style.display = 'flex';
        }
        if (this.elements.configContent) {
            this.elements.configContent.style.display = 'none';
        }
    }

    renderConfigurationTabs() {
        if (!this.elements.configTabsContainer) return;

        this.elements.configTabsContainer.innerHTML = `
            <ul class="nav nav-tabs nav-tabs-modern mb-4" id="configTabs" role="tablist">
                <li class="nav-item" role="presentation">
                    <button class="nav-link active" id="general-tab" data-bs-toggle="tab" data-bs-target="#general" type="button" role="tab">
                        <i class="bi bi-gear me-2"></i>General
                    </button>
                </li>
                <li class="nav-item" role="presentation">
                    <button class="nav-link" id="loterias-tab" data-bs-toggle="tab" data-bs-target="#loterias" type="button" role="tab">
                        <i class="bi bi-ticket-perforated me-2"></i>Loterías
                    </button>
                </li>
                <li class="nav-item" role="presentation">
                    <button class="nav-link" id="seguridad-tab" data-bs-toggle="tab" data-bs-target="#seguridad" type="button" role="tab">
                        <i class="bi bi-shield-lock me-2"></i>Seguridad
                    </button>
                </li>
                <li class="nav-item" role="presentation">
                    <button class="nav-link" id="backup-tab" data-bs-toggle="tab" data-bs-target="#backup" type="button" role="tab">
                        <i class="bi bi-cloud-arrow-down me-2"></i>Backup
                    </button>
                </li>
            </ul>

            <div class="tab-content" id="configTabContent">
                <!-- General Tab -->
                <div class="tab-pane fade show active" id="general" role="tabpanel">
                    <form id="generalConfigForm">
                        <div class="row">
                            <div class="col-md-6 mb-3">
                                <label class="form-label">Nombre del Negocio</label>
                                <input type="text" class="form-control" name="shopName" value="${this.settings.shopName}" required>
                            </div>
                            <div class="col-md-6 mb-3">
                                <label class="form-label">Teléfono</label>
                                <input type="text" class="form-control" name="shopPhone" value="${this.settings.shopPhone}">
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-md-6 mb-3">
                                <label class="form-label">Dirección</label>
                                <input type="text" class="form-control" name="shopAddress" value="${this.settings.shopAddress}">
                            </div>
                            <div class="col-md-6 mb-3">
                                <label class="form-label">RNC</label>
                                <input type="text" class="form-control" name="shopRNC" value="${this.settings.shopRNC}">
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-md-4 mb-3">
                                <label class="form-label">Valor por Defecto</label>
                                <input type="number" class="form-control" name="defaultValue" value="${this.settings.defaultValue}" step="0.01" min="0">
                            </div>
                            <div class="col-md-4 mb-3">
                                <label class="form-label">Límite Simple</label>
                                <input type="number" class="form-control" name="maxBetAmount" value="${this.settings.maxBetAmount}" min="1">
                            </div>
                            <div class="col-md-4 mb-3">
                                <label class="form-label">Límite Pale</label>
                                <input type="number" class="form-control" name="maxPaleAmount" value="${this.settings.maxPaleAmount}" min="1">
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-md-4 mb-3">
                                <label class="form-label">Tamaño de Fuente</label>
                                <input type="number" class="form-control" name="ticketFontSize" value="${this.settings.ticketFontSize}" min="10" max="50">
                            </div>
                            <div class="col-md-4 mb-3">
                                <label class="form-label">Formato de Ticket</label>
                                <select class="form-select" name="ticketFormat">
                                    <option value="abbreviated" ${this.settings.ticketFormat === 'abbreviated' ? 'selected' : ''}>Abreviado</option>
                                    <option value="full" ${this.settings.ticketFormat === 'full' ? 'selected' : ''}>Completo</option>
                                </select>
                            </div>
                            <div class="col-md-4 mb-3">
                                <label class="form-label">Tipo de Impresora</label>
                                <select class="form-select" name="printerType">
                                    <option value="thermal" ${this.settings.printerType === 'thermal' ? 'selected' : ''}>Térmica</option>
                                    <option value="normal" ${this.settings.printerType === 'normal' ? 'selected' : ''}>Normal</option>
                                </select>
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-md-4 mb-3">
                                <div class="form-check form-switch">
                                    <input class="form-check-input" type="checkbox" name="autoPrint" ${this.settings.autoPrint ? 'checked' : ''}>
                                    <label class="form-check-label">Auto-Imprimir</label>
                                </div>
                            </div>
                            <div class="col-md-4 mb-3">
                                <div class="form-check form-switch">
                                    <input class="form-check-input" type="checkbox" name="soundNotifications" ${this.settings.soundNotifications ? 'checked' : ''}>
                                    <label class="form-check-label">Sonidos</label>
                                </div>
                            </div>
                            <div class="col-md-4 mb-3">
                                <div class="form-check form-switch">
                                    <input class="form-check-input" type="checkbox" name="enableKeypad" ${this.settings.enableKeypad ? 'checked' : ''}>
                                    <label class="form-check-label">Teclado Virtual</label>
                                </div>
                            </div>
                        </div>
                        <button type="submit" class="btn btn-primary">Guardar Configuración General</button>
                    </form>
                </div>

                <!-- Loterías Tab -->
                <div class="tab-pane fade" id="loterias" role="tabpanel">
                    <div class="mb-4">
                        <h6>Configuración de Loterías</h6>
                        <p class="text-muted">Configura las abreviaturas y horarios de cierre para cada lotería.</p>
                    </div>
                    <div class="table-responsive">
                        <table class="table table-striped">
                            <thead>
                                <tr>
                                    <th>Lotería</th>
                                    <th>Abreviatura</th>
                                    <th>Hora de Cierre</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody id="lotteryConfigTable">
                                ${LOTERIAS.map(loteria => `
                                    <tr>
                                        <td>${loteria}</td>
                                        <td>
                                            <input type="text" class="form-control form-control-sm abbreviation-input" 
                                                   data-loteria="${loteria}" value="${this.lotteryAbbreviations[loteria] || ''}" 
                                                   maxlength="5" style="width: 80px;">
                                        </td>
                                        <td>
                                            <input type="time" class="form-control form-control-sm closing-time-input" 
                                                   data-loteria="${loteria}" value="${this.lotteryClosingTimes[loteria] || '20:00'}" 
                                                   style="width: 120px;">
                                        </td>
                                        <td>
                                            <button class="btn btn-sm btn-outline-primary save-lottery-config" data-loteria="${loteria}">
                                                <i class="bi bi-check"></i>
                                            </button>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                    <div class="mt-3">
                        <button class="btn btn-success" id="saveAllLotteryConfig">
                            <i class="bi bi-save me-2"></i>Guardar Todas las Configuraciones
                        </button>
                    </div>
                </div>

                <!-- Seguridad Tab -->
                <div class="tab-pane fade" id="seguridad" role="tabpanel">
                    <div class="row">
                        <div class="col-md-6">
                            <div class="card">
                                <div class="card-header">
                                    <h6 class="mb-0">Cambiar Contraseña</h6>
                                </div>
                                <div class="card-body">
                                    <form id="changePasswordForm">
                                        <div class="mb-3">
                                            <label class="form-label">Usuario Actual</label>
                                            <input type="text" class="form-control" value="${this.currentUser.username}" disabled>
                                        </div>
                                        <div class="mb-3">
                                            <label class="form-label">Nueva Contraseña</label>
                                            <input type="password" class="form-control" id="newPassword" required>
                                        </div>
                                        <div class="mb-3">
                                            <label class="form-label">Confirmar Contraseña</label>
                                            <input type="password" class="form-control" id="confirmPassword" required>
                                        </div>
                                        <button type="submit" class="btn btn-primary">Cambiar Contraseña</button>
                                    </form>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="card">
                                <div class="card-header">
                                    <h6 class="mb-0">Opciones de Seguridad</h6>
                                </div>
                                <div class="card-body">
                                    <div class="form-check form-switch mb-3">
                                        <input class="form-check-input" type="checkbox" id="autoBackupToggle" ${this.settings.autoBackup ? 'checked' : ''}>
                                        <label class="form-check-label" for="autoBackupToggle">Backup Automático</label>
                                    </div>
                                    <div class="form-check form-switch mb-3">
                                        <input class="form-check-input" type="checkbox" id="enableNotificationsToggle" ${this.settings.enableNotifications ? 'checked' : ''}>
                                        <label class="form-check-label" for="enableNotificationsToggle">Notificaciones</label>
                                    </div>
                                    <div class="form-check form-switch mb-3">
                                        <input class="form-check-input" type="checkbox" id="darkModeToggle" ${this.settings.darkMode ? 'checked' : ''}>
                                        <label class="form-check-label" for="darkModeToggle">Modo Oscuro</label>
                                    </div>
                                    <button class="btn btn-outline-primary w-100" id="saveSecuritySettings">
                                        <i class="bi bi-shield-check me-2"></i>Guardar Configuración de Seguridad
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Backup Tab -->
                <div class="tab-pane fade" id="backup" role="tabpanel">
                    <div class="row">
                        <div class="col-md-6">
                            <div class="card">
                                <div class="card-header">
                                    <h6 class="mb-0">Copia de Seguridad</h6>
                                </div>
                                <div class="card-body">
                                    <p class="text-muted">Crea una copia de seguridad de todos los datos del sistema.</p>
                                    <button class="btn btn-success w-100 mb-3" id="createBackup">
                                        <i class="bi bi-cloud-arrow-up me-2"></i>Crear Backup
                                    </button>
                                    <button class="btn btn-outline-info w-100" id="downloadBackup">
                                        <i class="bi bi-download me-2"></i>Descargar Backup
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="card">
                                <div class="card-header">
                                    <h6 class="mb-0">Restaurar Sistema</h6>
                                </div>
                                <div class="card-body">
                                    <p class="text-muted">Restaura el sistema desde un archivo de backup.</p>
                                    <div class="mb-3">
                                        <label class="form-label">Seleccionar archivo de backup</label>
                                        <input type="file" class="form-control" id="backupFile" accept=".json">
                                    </div>
                                    <button class="btn btn-warning w-100 mb-3" id="restoreBackup">
                                        <i class="bi bi-cloud-arrow-down me-2"></i>Restaurar Backup
                                    </button>
                                    <button class="btn btn-outline-danger w-100" id="resetSystem">
                                        <i class="bi bi-arrow-clockwise me-2"></i>Resetear Sistema
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Add event listeners for configuration forms
        this.initializeConfigurationEvents();
    }

    initializeConfigurationEvents() {
        // General configuration form
        const generalForm = document.getElementById('generalConfigForm');
        if (generalForm) {
            generalForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveGeneralConfiguration(new FormData(generalForm));
            });
        }

        // Lottery configuration
        const saveAllBtn = document.getElementById('saveAllLotteryConfig');
        if (saveAllBtn) {
            saveAllBtn.addEventListener('click', () => {
                this.saveAllLotteryConfig();
            });
        }

        // Individual lottery config buttons
        document.querySelectorAll('.save-lottery-config').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const loteria = e.target.closest('button').getAttribute('data-loteria');
                this.saveSingleLotteryConfig(loteria);
            });
        });

        // Security settings
        const securityBtn = document.getElementById('saveSecuritySettings');
        if (securityBtn) {
            securityBtn.addEventListener('click', () => {
                this.saveSecuritySettings();
            });
        }

        // Change password form
        const changePasswordForm = document.getElementById('changePasswordForm');
        if (changePasswordForm) {
            changePasswordForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.changePassword();
            });
        }

        // Backup buttons
        const createBackupBtn = document.getElementById('createBackup');
        if (createBackupBtn) {
            createBackupBtn.addEventListener('click', () => {
                this.performBackup(true);
            });
        }

        const downloadBackupBtn = document.getElementById('downloadBackup');
        if (downloadBackupBtn) {
            downloadBackupBtn.addEventListener('click', () => {
                this.downloadBackup();
            });
        }

        const restoreBackupBtn = document.getElementById('restoreBackup');
        if (restoreBackupBtn) {
            restoreBackupBtn.addEventListener('click', () => {
                this.restoreBackup();
            });
        }

        const resetSystemBtn = document.getElementById('resetSystem');
        if (resetSystemBtn) {
            resetSystemBtn.addEventListener('click', () => {
                this.resetSystem();
            });
        }
    }

    saveGeneralConfiguration(formData) {
        try {
            const newSettings = {
                shopName: formData.get('shopName'),
                shopAddress: formData.get('shopAddress'),
                shopPhone: formData.get('shopPhone'),
                shopRNC: formData.get('shopRNC'),
                defaultValue: parseFloat(formData.get('defaultValue')),
                maxBetAmount: parseInt(formData.get('maxBetAmount')),
                maxPaleAmount: parseInt(formData.get('maxPaleAmount')),
                ticketFontSize: parseInt(formData.get('ticketFontSize')),
                ticketFormat: formData.get('ticketFormat'),
                printerType: formData.get('printerType'),
                autoPrint: formData.get('autoPrint') === 'on',
                soundNotifications: formData.get('soundNotifications') === 'on',
                enableKeypad: formData.get('enableKeypad') === 'on'
            };

            this.settings = { ...this.settings, ...newSettings };
            this.saveSettings();

            // Update current value input
            if (this.elements.nValor) {
                this.elements.nValor.value = this.settings.defaultValue;
            }

            this.showToast('Configuración general guardada correctamente', 'success');
        } catch (error) {
            console.error('Error saving general configuration:', error);
            this.showToast('Error al guardar la configuración', 'danger');
        }
    }

    saveAllLotteryConfig() {
        try {
            const abbreviationInputs = document.querySelectorAll('.abbreviation-input');
            const closingTimeInputs = document.querySelectorAll('.closing-time-input');

            abbreviationInputs.forEach(input => {
                const loteria = input.getAttribute('data-loteria');
                const abbreviation = input.value.trim();
                if (abbreviation) {
                    this.lotteryAbbreviations[loteria] = abbreviation;
                }
            });

            closingTimeInputs.forEach(input => {
                const loteria = input.getAttribute('data-loteria');
                const closingTime = input.value;
                if (closingTime) {
                    this.lotteryClosingTimes[loteria] = closingTime;
                }
            });

            this.saveLotteryConfig();
            this.showToast('Configuración de loterías guardada correctamente', 'success');
        } catch (error) {
            console.error('Error saving lottery configuration:', error);
            this.showToast('Error al guardar la configuración de loterías', 'danger');
        }
    }

    saveSingleLotteryConfig(loteria) {
        try {
            const abbreviationInput = document.querySelector(`.abbreviation-input[data-loteria="${loteria}"]`);
            const closingTimeInput = document.querySelector(`.closing-time-input[data-loteria="${loteria}"]`);

            if (abbreviationInput && closingTimeInput) {
                const abbreviation = abbreviationInput.value.trim();
                const closingTime = closingTimeInput.value;

                if (abbreviation) {
                    this.lotteryAbbreviations[loteria] = abbreviation;
                }
                if (closingTime) {
                    this.lotteryClosingTimes[loteria] = closingTime;
                }

                this.saveLotteryConfig();
                this.showToast(`Configuración de ${loteria} guardada`, 'success');
            }
        } catch (error) {
            console.error('Error saving single lottery configuration:', error);
            this.showToast('Error al guardar la configuración', 'danger');
        }
    }

    saveSecuritySettings() {
        try {
            const autoBackup = document.getElementById('autoBackupToggle').checked;
            const enableNotifications = document.getElementById('enableNotificationsToggle').checked;
            const darkMode = document.getElementById('darkModeToggle').checked;

            this.settings.autoBackup = autoBackup;
            this.settings.enableNotifications = enableNotifications;
            this.settings.darkMode = darkMode;

            this.saveSettings();
            this.initializeTheme(); // Re-apply theme if changed

            this.showToast('Configuración de seguridad guardada', 'success');
        } catch (error) {
            console.error('Error saving security settings:', error);
            this.showToast('Error al guardar la configuración de seguridad', 'danger');
        }
    }

    changePassword() {
        const newPassword = document.getElementById('newPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (!newPassword || !confirmPassword) {
            this.showToast('Por favor complete todos los campos', 'warning');
            return;
        }

        if (newPassword !== confirmPassword) {
            this.showToast('Las contraseñas no coinciden', 'danger');
            return;
        }

        if (newPassword.length < 6) {
            this.showToast('La contraseña debe tener al menos 6 caracteres', 'warning');
            return;
        }

        // In a real application, this would be sent to a server
        // For demo purposes, we'll just show a success message
        this.showToast('Contraseña cambiada correctamente', 'success');
        
        // Clear the form
        document.getElementById('changePasswordForm').reset();
    }

    // ===== BACKUP AND RESTORE =====
    performBackup(showMessage = false) {
        try {
            const backupData = {
                version: '1.0',
                timestamp: new Date().toISOString(),
                salesHistory: this.salesHistory,
                deletedTickets: this.deletedTickets,
                numberLimits: this.numberLimits,
                paleLimits: this.paleLimits,
                favorites: this.favorites,
                settings: this.settings,
                lotteryAbbreviations: this.lotteryAbbreviations,
                lotteryClosingTimes: this.lotteryClosingTimes
            };

            localStorage.setItem('lotteryBackup', JSON.stringify(backupData));
            
            if (showMessage) {
                this.showToast('Copia de seguridad creada correctamente', 'success');
            }
            
            return backupData;
        } catch (error) {
            console.error('Error creating backup:', error);
            if (showMessage) {
                this.showToast('Error al crear la copia de seguridad', 'danger');
            }
            return null;
        }
    }

    downloadBackup() {
        try {
            const backupData = this.performBackup(false);
            if (!backupData) {
                this.showToast('No hay datos para descargar', 'warning');
                return;
            }

            const dataStr = JSON.stringify(backupData, null, 2);
            const dataBlob = new Blob([dataStr], { type: 'application/json' });
            
            const url = URL.createObjectURL(dataBlob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `lottery-backup-${new Date().toISOString().split('T')[0]}.json`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            
            this.showToast('Backup descargado correctamente', 'success');
        } catch (error) {
            console.error('Error downloading backup:', error);
            this.showToast('Error al descargar el backup', 'danger');
        }
    }

    restoreBackup() {
        try {
            const fileInput = document.getElementById('backupFile');
            const file = fileInput.files[0];
            
            if (!file) {
                this.showToast('Por favor seleccione un archivo de backup', 'warning');
                return;
            }

            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const backupData = JSON.parse(e.target.result);
                    
                    // Validate backup data structure
                    if (!backupData.salesHistory || !backupData.settings) {
                        throw new Error('Formato de backup inválido');
                    }

                    // Restore data
                    this.salesHistory = backupData.salesHistory;
                    this.deletedTickets = backupData.deletedTickets || [];
                    this.numberLimits = backupData.numberLimits || {};
                    this.paleLimits = backupData.paleLimits || {};
                    this.favorites = backupData.favorites || [];
                    this.settings = { ...this.settings, ...backupData.settings };
                    this.lotteryAbbreviations = { ...this.lotteryAbbreviations, ...backupData.lotteryAbbreviations };
                    this.lotteryClosingTimes = { ...this.lotteryClosingTimes, ...backupData.lotteryClosingTimes };

                    // Save to localStorage
                    this.saveSalesHistory();
                    this.saveDeletedTickets();
                    this.saveNumberLimits();
                    this.saveFavorites();
                    this.saveSettings();
                    this.saveLotteryConfig();

                    // Update UI
                    this.updateStats();
                    this.renderEntries();
                    
                    this.showToast('Sistema restaurado correctamente desde el backup', 'success');
                    
                    // Clear file input
                    fileInput.value = '';
                    
                } catch (error) {
                    console.error('Error parsing backup file:', error);
                    this.showToast('Error al procesar el archivo de backup', 'danger');
                }
            };
            reader.readAsText(file);
        } catch (error) {
            console.error('Error restoring backup:', error);
            this.showToast('Error al restaurar el backup', 'danger');
        }
    }

    resetSystem() {
        if (!confirm('¿ESTÁ SEGURO? Esta acción eliminará todos los datos del sistema y no se puede deshacer.')) {
            return;
        }

        if (!confirm('¿REALMENTE ESTÁ SEGURO? Todos los datos de ventas, historial y configuración serán eliminados permanentemente.')) {
            return;
        }

        try {
            // Clear all data
            this.salesHistory = [];
            this.deletedTickets = [];
            this.numberLimits = {};
            this.paleLimits = {};
            this.favorites = [];
            this.currentEntries = [];
            
            // Reset to default settings
            this.settings = {
                shopName: 'Mi Lotería Premium',
                shopAddress: 'Calle Principal #123',
                shopPhone: '(809) 123-4567',
                shopRNC: '123456789',
                defaultValue: 1,
                printerType: 'thermal',
                autoPrint: true,
                soundNotifications: true,
                maxBetAmount: 30,
                maxPaleAmount: 30,
                darkMode: false,
                enableKeypad: true,
                autoBackup: true,
                enableNotifications: true,
                ticketFontSize: 30,
                ticketFormat: 'abbreviated'
            };

            this.lotteryAbbreviations = { ...DEFAULT_ABBREVIATIONS };
            this.lotteryClosingTimes = { ...DEFAULT_CLOSING_TIMES };

            // Clear localStorage
            localStorage.removeItem('salesHistory');
            localStorage.removeItem('deletedTickets');
            localStorage.removeItem('numberLimits');
            localStorage.removeItem('paleLimits');
            localStorage.removeItem('favorites');
            localStorage.removeItem('lotterySettings');
            localStorage.removeItem('lotteryConfig');
            localStorage.removeItem('lotteryBackup');

            // Save default settings
            this.saveSettings();
            this.saveLotteryConfig();

            // Update UI
            this.updateStats();
            this.renderEntries();
            
            this.showToast('Sistema reseteado correctamente', 'success');
        } catch (error) {
            console.error('Error resetting system:', error);
            this.showToast('Error al resetear el sistema', 'danger');
        }
    }

    // ===== EVENT LISTENERS =====
    setupEventListeners() {
        // Main action buttons
        this.addEventListenerSafe('add_entry', 'click', () => this.addEntry());
        this.addEventListenerSafe('finalize_ticket', 'click', () => this.finalizeTicket());
        this.addEventListenerSafe('clear_entries', 'click', () => this.clearEntries());
        this.addEventListenerSafe('save_draft', 'click', () => this.saveDraft());
        this.addEventListenerSafe('load_draft', 'click', () => this.loadDraft());
        
        // History actions
        this.addEventListenerSafe('refresh_history', 'click', () => this.loadSalesHistory());
        this.addEventListenerSafe('export_history', 'click', () => this.exportHistory());
        this.addEventListenerSafe('apply_filter', 'click', () => this.applyFilters());
        
        // Balance actions
        this.addEventListenerSafe('refresh_balance', 'click', () => this.calculateBalance());
        this.addEventListenerSafe('export_balance', 'click', () => this.exportBalance());
        this.addEventListenerSafe('calculate_balance', 'click', () => this.calculateBalance());
        
        // Stats actions
        this.addEventListenerSafe('generate_stats', 'click', () => this.generateStats());
        
        // Theme and sound
        this.addEventListenerSafe('themeToggle', 'click', () => this.toggleTheme());
        if (this.elements.themeToggleBtn) {
            this.elements.themeToggleBtn.addEventListener('click', () => this.toggleTheme());
        }
        if (this.elements.soundToggle) {
            this.elements.soundToggle.addEventListener('change', () => this.toggleSound());
        }
        
        // Other controls
        if (this.elements.statsPeriod) {
            this.elements.statsPeriod.addEventListener('change', () => this.toggleStatsPeriod());
        }
        if (this.elements.historySearch) {
            this.elements.historySearch.addEventListener('input', 
                this.debounce(() => this.filterHistoryEntries(), 300));
        }
        if (this.elements.addToFavorites) {
            this.elements.addToFavorites.addEventListener('click', () => this.addToFavorites());
        }
        
        // Value input for limit updates
        if (this.elements.nValor) {
            this.elements.nValor.addEventListener('input', () => this.updateLimitIndicators());
        }

        // Auto backup
        if (this.settings.autoBackup) {
            this.scheduleAutoBackup();
        }

        // Periodic checks
        setInterval(() => this.checkClosedLotteries(), 60000);
        setInterval(() => this.checkAndResetDailyLimits(), 3600000);
    }

    addEventListenerSafe(elementId, event, handler) {
        const element = document.getElementById(elementId);
        if (element) {
            element.addEventListener(event, handler);
        }
    }

    // ===== LOTTERY INITIALIZATION =====
    initializeLoterias() {
        if (!this.elements.lotteryCheckboxes || !this.elements.filterLoteria) return;

        // Populate lottery checkboxes
        LOTERIAS.forEach(loteria => {
            const checkboxContainer = document.createElement('div');
            checkboxContainer.className = 'lottery-selection-item';

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.id = `lottery_${loteria.replace(/\s+/g, '_')}`;
            checkbox.value = loteria;
            checkbox.addEventListener('change', () => this.updateSelectedLoterias());

            const label = document.createElement('label');
            label.htmlFor = checkbox.id;
            label.textContent = loteria;

            checkboxContainer.appendChild(checkbox);
            checkboxContainer.appendChild(label);
            this.elements.lotteryCheckboxes.appendChild(checkboxContainer);
        });

        // Populate filter lottery select
        LOTERIAS.forEach(loteria => {
            const option = document.createElement('option');
            option.value = loteria;
            option.textContent = loteria;
            this.elements.filterLoteria.appendChild(option);
        });
    }

    initializeLotterySelection() {
        if (!this.elements.nLoteriaToggle || !this.elements.lotteryDropdown) return;

        // Toggle dropdown
        this.elements.nLoteriaToggle.addEventListener('click', () => {
            this.elements.lotteryDropdown.classList.toggle('show');
        });

        // Select all lotteries
        if (this.elements.selectAllLoterias) {
            this.elements.selectAllLoterias.addEventListener('click', () => {
                const checkboxes = this.elements.lotteryCheckboxes.querySelectorAll('input[type="checkbox"]');
                const allChecked = Array.from(checkboxes).every(cb => cb.checked);
                checkboxes.forEach(cb => cb.checked = !allChecked);
                this.updateSelectedLoterias();
            });
        }

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.elements.nLoteriaToggle.contains(e.target) && 
                !this.elements.lotteryDropdown.contains(e.target)) {
                this.elements.lotteryDropdown.classList.remove('show');
            }
        });
    }

    updateSelectedLoterias() {
        if (!this.elements.lotteryCheckboxes) return;

        const checkboxes = this.elements.lotteryCheckboxes.querySelectorAll('input[type="checkbox"]:checked:not(:disabled)');
        this.selectedLoterias = Array.from(checkboxes).map(cb => cb.value);

        // Update display
        if (this.selectedLoterias.length === 0) {
            this.elements.selectedLoteriaText.textContent = 'Seleccionar lotería';
            this.elements.selectedLoteriasDisplay.textContent = '';
        } else if (this.selectedLoterias.length === 1) {
            this.elements.selectedLoteriaText.textContent = this.selectedLoterias[0];
            this.elements.selectedLoteriasDisplay.textContent = '';
        } else {
            this.elements.selectedLoteriaText.textContent = `${this.selectedLoterias.length} loterías seleccionadas`;
            this.elements.selectedLoteriasDisplay.textContent = this.selectedLoterias.join(', ');
        }

        // Update limit indicators
        this.updateLimitIndicators();
    }

    // ===== KEYPAD INITIALIZATION =====
    initializeKeypad() {
        if (!this.elements.quickNumbers) return;

        document.querySelectorAll('.keypad-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const value = e.target.getAttribute('data-value');
                const action = e.target.getAttribute('data-action');

                if (value !== null) {
                    this.handleKeypadNumber(value, e.target);
                } else if (action === 'clear') {
                    this.handleKeypadClear();
                } else if (action === 'enter') {
                    this.addEntry();
                }

                this.updateLimitIndicators();
            });
        });
    }

    handleKeypadNumber(value, button) {
        if (this.betType === 'simple') {
            const currentValue = this.elements.nNumero.value;
            if (currentValue.length < 2) {
                this.elements.nNumero.value = currentValue + value;
                this.addPulseAnimation(button);
            }
        } else {
            const firstInput = this.elements.nNumero1;
            const secondInput = this.elements.nNumero2;

            if (firstInput.value.length < 2) {
                firstInput.value = firstInput.value + value;
                this.addPulseAnimation(button);
            } else if (secondInput.value.length < 2) {
                secondInput.value = secondInput.value + value;
                this.addPulseAnimation(button);
            }
        }
    }

    handleKeypadClear() {
        if (this.betType === 'simple') {
            this.elements.nNumero.value = '';
        } else {
            this.elements.nNumero1.value = '';
            this.elements.nNumero2.value = '';
        }
    }

    addPulseAnimation(element) {
        element.classList.add('pulse');
        setTimeout(() => element.classList.remove('pulse'), 600);
    }

    // ===== BET TYPE TOGGLE =====
    initializeBetTypeToggle() {
        document.querySelectorAll('.bet-type-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Update active state
                document.querySelectorAll('.bet-type-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');

                // Update bet type
                this.betType = e.target.getAttribute('data-type');

                // Toggle input visibility
                if (this.betType === 'simple') {
                    this.elements.simpleNumberInput.style.display = 'block';
                    this.elements.paleNumberInput.style.display = 'none';
                    this.elements.nNumero.focus();
                } else {
                    this.elements.simpleNumberInput.style.display = 'none';
                    this.elements.paleNumberInput.style.display = 'block';
                    this.elements.nNumero1.focus();
                }

                this.updateLimitIndicators();
            });
        });
    }

    // ===== THEME MANAGEMENT =====
    initializeTheme() {
        if (this.settings.darkMode) {
            document.documentElement.setAttribute('data-theme', 'dark');
            if (this.elements.themeToggleBtn) {
                this.elements.themeToggleBtn.innerHTML = '<i class="bi bi-sun-fill"></i>';
            }
        } else {
            document.documentElement.removeAttribute('data-theme');
            if (this.elements.themeToggleBtn) {
                this.elements.themeToggleBtn.innerHTML = '<i class="bi bi-moon-stars-fill"></i>';
            }
        }
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            if (this.elements.themeToggleBtn) {
                this.elements.themeToggleBtn.innerHTML = '<i class="bi bi-moon-stars-fill"></i>';
            }
            this.settings.darkMode = false;
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            if (this.elements.themeToggleBtn) {
                this.elements.themeToggleBtn.innerHTML = '<i class="bi bi-sun-fill"></i>';
            }
            this.settings.darkMode = true;
        }
        this.saveSettings();
    }

    toggleSound() {
        this.soundEnabled = this.elements.soundToggle.checked;
        this.settings.soundNotifications = this.soundEnabled;
        this.saveSettings();
    }

    // ===== KEYBOARD SHORTCUTS =====
    initializeKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'n') {
                e.preventDefault();
                this.addEntry();
            } else if (e.ctrlKey && e.key === 's') {
                e.preventDefault();
                this.finalizeTicket();
            } else if (e.ctrlKey && e.key === 'd') {
                e.preventDefault();
                this.saveDraft();
            } else if (e.ctrlKey && e.key === 'l') {
                e.preventDefault();
                this.loadDraft();
            } else if (e.ctrlKey && e.key === 'Delete') {
                e.preventDefault();
                this.clearEntries();
            } else if (e.ctrlKey && e.key === 'f') {
                e.preventDefault();
                const activeTab = document.querySelector('.tab-pane.active').id;
                if (activeTab === 'historial' && this.elements.historySearch) {
                    this.elements.historySearch.focus();
                }
            } else if (e.ctrlKey && e.key === 'p') {
                e.preventDefault();
                if (this.currentEntries.length > 0) {
                    this.finalizeTicket();
                }
            } else if (e.ctrlKey && e.key === 't') {
                e.preventDefault();
                this.toggleTheme();
            } else if (e.ctrlKey && e.key === 'b') {
                e.preventDefault();
                this.performBackup();
            } else if (e.key === 'F1') {
                e.preventDefault();
                this.showKeyboardShortcuts();
            }
        });
    }

    showKeyboardShortcuts() {
        this.showToast('Atajos de teclado disponibles en la esquina inferior izquierda', 'info');
    }

    // ===== NUMERIC INPUT VALIDATION =====
    initializeNumericInputs() {
        const numericInputs = document.querySelectorAll('input[type="tel"]');
        numericInputs.forEach(input => {
            input.addEventListener('input', (e) => {
                let value = e.target.value.replace(/[^0-9]/g, '');
                e.target.value = value;

                if (input.id === 'n_numero' || input.id === 'n_numero1' || input.id === 'n_numero2') {
                    this.updateLimitIndicators();
                }
            });

            input.addEventListener('focus', (e) => {
                e.target.select();
            });

            input.addEventListener('keypress', (e) => {
                if (!/[0-9]/.test(e.key) && !['Enter', 'Tab', 'Backspace'].includes(e.key)) {
                    e.preventDefault();
                }
            });
        });

        // Handle value input (decimal)
        if (this.elements.nValor) {
            this.elements.nValor.addEventListener('input', (e) => {
                let value = e.target.value.replace(/[^0-9.]/g, '');
                const parts = value.split('.');
                if (parts.length > 2) {
                    value = parts[0] + '.' + parts.slice(1).join('');
                }
                e.target.value = value;
            });
        }
    }

    // ===== ONLINE/OFFLINE STATUS =====
    initializeOnlineStatus() {
        window.addEventListener('online', () => {
            this.isOnline = true;
            if (this.elements.offlineIndicator) {
                this.elements.offlineIndicator.classList.remove('show');
            }
            this.showToast('Conexión restablecida', 'success');
            this.syncData();
        });

        window.addEventListener('offline', () => {
            this.isOnline = false;
            if (this.elements.offlineIndicator) {
                this.elements.offlineIndicator.classList.add('show');
            }
            this.showToast('Modo offline activado', 'warning');
        });
    }

    syncData() {
        if (!this.isOnline) return;

        const offlineData = localStorage.getItem('offlineData');
        if (offlineData) {
            const data = JSON.parse(offlineData);
            if (data.salesHistory && data.salesHistory.length > 0) {
                this.salesHistory = [...this.salesHistory, ...data.salesHistory];
                this.saveSalesHistory();
                this.showToast(`${data.salesHistory.length} tickets sincronizados`, 'success');
            }
            localStorage.removeItem('offlineData');
        }
    }

    // ===== NOTIFICATIONS =====
    initializeNotifications() {
        if ('Notification' in window && this.settings.enableNotifications) {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    this.showNotification('Notificaciones activadas', 'Sistema de loterías listo');
                }
            });
        }

        const notificationsToggle = document.getElementById('notificationsToggle');
        if (notificationsToggle) {
            notificationsToggle.addEventListener('click', () => {
                this.showNotification('Panel de notificaciones', 'Funcionalidad en desarrollo');
            });
        }
    }

    showNotification(title, body) {
        if ('Notification' in window && Notification.permission === 'granted' && this.settings.enableNotifications) {
            new Notification(title, {
                body: body,
                icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🎲</text></svg>'
            });
        }
    }

    // ===== ENTRY MANAGEMENT =====
    addEntry() {
        let numero, valor;

        valor = parseFloat(this.elements.nValor.value);

        // Validation
        if (isNaN(valor) || valor <= 0) {
            this.showToast('Valor inválido.', 'danger');
            return;
        }

        if (this.selectedLoterias.length === 0) {
            this.showToast('Debe seleccionar al menos una lotería.', 'danger');
            return;
        }

        // Check if any selected lottery is closed
        const now = new Date();
        const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        const closedSelectedLotteries = this.selectedLoterias.filter(loteria => {
            const closingTime = this.lotteryClosingTimes[loteria] || '20:00';
            return currentTime > closingTime;
        });

        if (closedSelectedLotteries.length > 0) {
            this.showToast(`Las siguientes loterías están cerradas: ${closedSelectedLotteries.join(', ')}`, 'danger');
            return;
        }

        if (this.betType === 'simple') {
            numero = this.elements.nNumero.value.trim();

            if (!/^[0-9]{1,2}$/.test(numero)) {
                this.showToast('Número inválido: solo 1 o 2 dígitos.', 'danger');
                return;
            }

            // Check limits for each selected lottery
            let canAddAll = true;
            let failedLoterias = [];

            this.selectedLoterias.forEach(loteria => {
                const key = `${numero}-${loteria}`;
                const currentLimit = this.numberLimits[key] || 0;
                if (currentLimit + valor > this.settings.maxBetAmount) {
                    canAddAll = false;
                    failedLoterias.push(loteria);
                }
            });

            if (!canAddAll) {
                this.showToast(`Límite excedido para el número ${numero} en: ${failedLoterias.join(', ')}.`, 'danger');
                return;
            }

            // Add entries for each selected lottery
            this.selectedLoterias.forEach(loteria => {
                this.currentEntries.push({
                    numero,
                    loteria,
                    valor: Number(valor),
                    type: 'simple'
                });

                // Update limit
                const key = `${numero}-${loteria}`;
                this.numberLimits[key] = (this.numberLimits[key] || 0) + valor;
            });
        } else {
            const numero1 = this.elements.nNumero1.value.trim();
            const numero2 = this.elements.nNumero2.value.trim();

            if (!/^[0-9]{1,2}$/.test(numero1) || !/^[0-9]{1,2}$/.test(numero2)) {
                this.showToast('Números inválidos: solo 1 o 2 dígitos cada uno.', 'danger');
                return;
            }

            numero = `${numero1}-${numero2}`;

            // Check limits for each selected lottery
            let canAddAll = true;
            let failedLoterias = [];

            this.selectedLoterias.forEach(loteria => {
                const paleKey = `${numero1}-${numero2}-${loteria}`;
                const currentLimit = this.paleLimits[paleKey] || 0;
                if (currentLimit + valor > this.settings.maxPaleAmount) {
                    canAddAll = false;
                    failedLoterias.push(loteria);
                }
            });

            if (!canAddAll) {
                this.showToast(`Límite excedido para el pale ${numero} en: ${failedLoterias.join(', ')}.`, 'danger');
                return;
            }

            // Add entries for each selected lottery
            this.selectedLoterias.forEach(loteria => {
                this.currentEntries.push({
                    numero,
                    loteria,
                    valor: Number(valor),
                    type: 'pale',
                    numero1,
                    numero2
                });

                // Update limit
                const paleKey = `${numero1}-${numero2}-${loteria}`;
                this.paleLimits[paleKey] = (this.paleLimits[paleKey] || 0) + valor;
            });
        }

        // Update UI
        this.renderEntries();
        this.saveNumberLimits();

        // Reset form
        if (this.betType === 'simple') {
            this.elements.nNumero.value = '';
            this.elements.nNumero.focus();
        } else {
            this.elements.nNumero1.value = '';
            this.elements.nNumero2.value = '';
            this.elements.nNumero1.focus();
        }
        this.elements.nValor.value = this.settings.defaultValue;

        // Update limit indicators
        this.updateLimitIndicators();

        // Play sound if enabled
        if (this.soundEnabled) {
            this.playSound('add');
        }

        const loteriasText = this.selectedLoterias.length === 1 ? 'lotería' : 'loterías';
        this.showToast(`Jugada agregada a ${this.selectedLoterias.length} ${loteriasText} correctamente.`, 'success');
    }

    renderEntries() {
        if (!this.elements.entriesTable) return;

        this.elements.entriesTable.innerHTML = '';
        let total = 0;

        this.currentEntries.forEach((entry, index) => {
            total += entry.valor;

            const row = document.createElement('tr');
            row.innerHTML = `
                <td class="fw-bold">${entry.numero}</td>
                <td class="text-truncate" style="max-width: 100px;" title="${entry.loteria}">${entry.loteria}</td>
                <td class="text-end fw-bold">$${this.formatCurrency(entry.valor)}</td>
                <td class="text-center">
                    <button class="btn btn-sm btn-outline-danger delete-entry" data-index="${index}" title="Eliminar jugada">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
            `;
            this.elements.entriesTable.appendChild(row);
        });

        // Update total and count
        if (this.elements.currentTotal) {
            this.elements.currentTotal.textContent = this.formatCurrency(total);
        }
        if (this.elements.entriesCount) {
            this.elements.entriesCount.textContent = `${this.currentEntries.length} jugada${this.currentEntries.length !== 1 ? 's' : ''}`;
        }

        // Add event listeners to delete buttons
        document.querySelectorAll('.delete-entry').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.currentTarget.getAttribute('data-index'));
                this.deleteEntry(index);
            });
        });
    }

    deleteEntry(index) {
        const entry = this.currentEntries[index];

        // Update limits
        if (entry.type === 'simple') {
            const key = `${entry.numero}-${entry.loteria}`;
            const currentLimit = this.numberLimits[key] || 0;
            this.numberLimits[key] = Math.max(0, currentLimit - entry.valor);
        } else {
            const paleKey = `${entry.numero1}-${entry.numero2}-${entry.loteria}`;
            const currentLimit = this.paleLimits[paleKey] || 0;
            this.paleLimits[paleKey] = Math.max(0, currentLimit - entry.valor);
        }

        // Remove entry
        this.currentEntries.splice(index, 1);
        this.renderEntries();
        this.saveNumberLimits();
        this.updateLimitIndicators();

        if (this.soundEnabled) {
            this.playSound('delete');
        }

        this.showToast('Jugada eliminada.', 'info');
    }

    clearEntries() {
        if (this.currentEntries.length === 0) {
            this.showToast('No hay jugadas para limpiar.', 'info');
            return;
        }

        if (confirm('¿Está seguro de que desea limpiar todas las jugadas?')) {
            // Reset limits for all entries
            this.currentEntries.forEach(entry => {
                if (entry.type === 'simple') {
                    const key = `${entry.numero}-${entry.loteria}`;
                    const currentLimit = this.numberLimits[key] || 0;
                    this.numberLimits[key] = Math.max(0, currentLimit - entry.valor);
                } else {
                    const paleKey = `${entry.numero1}-${entry.numero2}-${entry.loteria}`;
                    const currentLimit = this.paleLimits[paleKey] || 0;
                    this.paleLimits[paleKey] = Math.max(0, currentLimit - entry.valor);
                }
            });

            this.currentEntries = [];
            this.renderEntries();
            this.saveNumberLimits();
            this.updateLimitIndicators();

            if (this.soundEnabled) {
                this.playSound('clear');
            }

            this.showToast('Todas las jugadas han sido eliminadas.', 'info');
        }
    }

    // ===== LIMIT INDICATORS =====
    updateLimitIndicators() {
        const valor = parseFloat(this.elements.nValor?.value) || 0;

        if (this.betType === 'simple') {
            this.updateSimpleLimitIndicator(valor);
        } else {
            this.updatePaleLimitIndicator(valor);
        }
    }

    updateSimpleLimitIndicator(valor) {
        const numero = this.elements.nNumero?.value.trim();

        if (numero && this.selectedLoterias.length > 0) {
            let allValid = true;
            let lowestRemainingLimit = Infinity;

            this.selectedLoterias.forEach(loteria => {
                const key = `${numero}-${loteria}`;
                const currentLimit = this.numberLimits[key] || 0;
                const remainingLimit = this.settings.maxBetAmount - currentLimit;
                lowestRemainingLimit = Math.min(lowestRemainingLimit, remainingLimit);

                if (valor > remainingLimit) {
                    allValid = false;
                }
            });

            this.updateLimitIndicatorDisplay(this.elements.numberLimitIndicator, allValid, lowestRemainingLimit, this.settings.maxBetAmount);
        } else {
            if (this.elements.numberLimitIndicator) {
                this.elements.numberLimitIndicator.textContent = '';
            }
        }

        if (this.elements.paleLimitIndicator) {
            this.elements.paleLimitIndicator.textContent = '';
        }
    }

    updatePaleLimitIndicator(valor) {
        const numero1 = this.elements.nNumero1?.value.trim();
        const numero2 = this.elements.nNumero2?.value.trim();

        if (numero1 && numero2 && this.selectedLoterias.length > 0) {
            let allValid = true;
            let lowestRemainingLimit = Infinity;

            this.selectedLoterias.forEach(loteria => {
                const paleKey = `${numero1}-${numero2}-${loteria}`;
                const currentLimit = this.paleLimits[paleKey] || 0;
                const remainingLimit = this.settings.maxPaleAmount - currentLimit;
                lowestRemainingLimit = Math.min(lowestRemainingLimit, remainingLimit);

                if (valor > remainingLimit) {
                    allValid = false;
                }
            });

            this.updateLimitIndicatorDisplay(this.elements.paleLimitIndicator, allValid, lowestRemainingLimit, this.settings.maxPaleAmount);
        } else {
            if (this.elements.paleLimitIndicator) {
                this.elements.paleLimitIndicator.textContent = '';
            }
        }

        if (this.elements.numberLimitIndicator) {
            this.elements.numberLimitIndicator.textContent = '';
        }
    }

    updateLimitIndicatorDisplay(element, allValid, lowestRemainingLimit, maxAmount) {
        if (!element) return;

        if (!allValid) {
            element.className = 'limit-indicator limit-danger';
            element.textContent = `Límite excedido. Máximo disponible: $${this.formatCurrency(lowestRemainingLimit)}`;
        } else if (lowestRemainingLimit < maxAmount * 0.3) {
            element.className = 'limit-indicator limit-warning';
            element.textContent = `Límite cercano. Restante: $${this.formatCurrency(lowestRemainingLimit)}`;
        } else {
            element.className = 'limit-indicator limit-success';
            element.textContent = `Disponible: $${this.formatCurrency(lowestRemainingLimit)}`;
        }
    }

    // ===== TICKET MANAGEMENT =====
    async finalizeTicket() {
        if (this.currentEntries.length === 0) {
            this.showToast('No hay jugadas en el ticket.', 'warning');
            return;
        }

        this.showLoading();

        try {
            // Simulate processing time
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Calculate total
            let total = 0;
            this.currentEntries.forEach(entry => {
                total += entry.valor;
            });

            // Create ticket data
            const now = new Date();
            const ticketData = {
                id: this.generateTicketId(),
                date: now.toISOString(),
                localDate: this.formatDateForInput(now),
                entries: [...this.currentEntries],
                total: total,
                deleted: false,
                user: this.currentUser ? this.currentUser.username : 'invitado'
            };

            // Add to history
            this.salesHistory.push(ticketData);
            this.saveSalesHistory();
            this.saveOfflineData();

            // Generate and print ticket
            this.generateTicket(ticketData);

            // Clear current entries
            this.currentEntries = [];
            this.renderEntries();
            this.updateStats();

            this.hideLoading();
            this.showToast('Ticket guardado e impreso correctamente.', 'success');

            if (this.soundEnabled) {
                this.playSound('success');
            }

            if (this.settings.enableNotifications) {
                this.showNotification('Ticket guardado', `Ticket #${ticketData.id} guardado correctamente`);
            }
        } catch (error) {
            this.hideLoading();
            this.showToast('Error al procesar el ticket.', 'danger');
            console.error('Error finalizing ticket:', error);
        }
    }

    generateTicket(ticketData) {
        // Group entries by number and value
        const groupedEntries = {};
        ticketData.entries.forEach(entry => {
            const key = `${entry.numero}-${entry.valor}`;
            if (!groupedEntries[key]) {
                groupedEntries[key] = {
                    numero: entry.numero,
                    valor: entry.valor,
                    loterias: []
                };
            }
            groupedEntries[key].loterias.push(entry.loteria);
        });

        const groupedArray = Object.values(groupedEntries);

        // Create ticket window
        const ticketWindow = window.open('', '', 'width=400,height=600');

        // Generate ticket HTML
        const ticketHTML = this.generateTicketHTML(ticketData, groupedArray);
        
        ticketWindow.document.write(ticketHTML);
        ticketWindow.document.close();

        // Auto-print if enabled
        if (this.settings.autoPrint) {
            setTimeout(() => {
                ticketWindow.print();
            }, 500);
        }
    }

    generateTicketHTML(ticketData, groupedArray) {
        return `
<!DOCTYPE html>
<html>
<head>
    <title>Ticket de Lotería</title>
    <style>
        body {
            font-family: 'Courier New', monospace;
            margin: 0;
            padding: 10px;
            width: 380px;
            font-size: ${this.settings.ticketFontSize}px;
        }
        .header {
            text-align: center;
            margin-bottom: 15px;
            border-bottom: 1px dashed #000;
            padding-bottom: 10px;
        }
        .header h1 {
            margin: 0;
            font-size: ${this.settings.ticketFontSize + 6}px;
        }
        .header p {
            margin: 3px 0;
            font-size: ${this.settings.ticketFontSize - 6}px;
        }
        .ticket-info {
            margin-bottom: 10px;
            font-size: ${this.settings.ticketFontSize - 6}px;
        }
        .ticket-info div {
            margin-bottom: 3px;
        }
        .abbreviations {
            margin-bottom: 10px;
            font-size: ${this.settings.ticketFontSize - 10}px;
        }
        .abbreviations-title {
            font-weight: bold;
            margin-bottom: 5px;
        }
        .abbreviation {
            margin-bottom: 2px;
        }
        .ticket-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 10px;
        }
        .ticket-table th {
            text-align: left;
            border-bottom: 1px dashed #000;
            padding: 3px 0;
        }
        .ticket-table td {
            padding: 3px 0;
        }
        .ticket-table .number {
            text-align: center;
            font-weight: bold;
        }
        .ticket-table .lottery {
            text-align: left;
        }
        .ticket-table .value {
            text-align: right;
        }
        .total {
            text-align: right;
            font-weight: bold;
            font-size: ${this.settings.ticketFontSize + 2}px;
            border-top: 1px dashed #000;
            padding-top: 5px;
            margin-top: 5px;
        }
        .footer {
            text-align: center;
            margin-top: 15px;
            font-size: ${this.settings.ticketFontSize - 10}px;
            border-top: 1px dashed #000;
            padding-top: 10px;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>${this.settings.shopName}</h1>
        <p>${this.settings.shopAddress}</p>
        <p>Tel: ${this.settings.shopPhone}</p>
        <p>RNC: ${this.settings.shopRNC}</p>
    </div>

    <div class="ticket-info">
        <div><strong>Ticket:</strong> ${ticketData.id}</div>
        <div><strong>Fecha:</strong> ${this.formatDate(ticketData.date)}</div>
        <div><strong>Hora:</strong> ${this.formatTime(ticketData.date)}</div>
        <div><strong>Vendedor:</strong> ${ticketData.user}</div>
    </div>

    ${this.settings.ticketFormat === 'abbreviated' ? this.generateAbbreviationsSection(groupedArray) : ''}

    <table class="ticket-table">
        <thead>
            <tr>
                <th class="number">Núm.</th>
                <th class="lottery">Lotería</th>
                <th class="value">Valor</th>
            </tr>
        </thead>
        <tbody>
            ${groupedArray.map(entry => {
                const lotteryDisplay = this.settings.ticketFormat === 'abbreviated' 
                    ? entry.loterias.map(l => this.lotteryAbbreviations[l] || l).join(', ')
                    : entry.loterias.join(', ');
                return `
                    <tr>
                        <td class="number">${entry.numero}</td>
                        <td class="lottery">${lotteryDisplay}</td>
                        <td class="value">$${this.formatCurrency(entry.valor)}</td>
                    </tr>
                `;
            }).join('')}
        </tbody>
    </table>

    <div class="total">
        TOTAL: $${this.formatCurrency(ticketData.total)}
    </div>

    <div class="footer">
        <p>¡Gracias por su compra!</p>
        <p>Sistema de Loterías Premium</p>
    </div>
</body>
</html>
        `;
    }

    generateAbbreviationsSection(groupedArray) {
        const usedLotteries = new Set();
        groupedArray.forEach(entry => {
            entry.loterias.forEach(loteria => usedLotteries.add(loteria));
        });

        return `
            <div class="abbreviations">
                <div class="abbreviations-title">Abreviaturas:</div>
                ${Array.from(usedLotteries).map(loteria => 
                    `<div class="abbreviation">${this.lotteryAbbreviations[loteria] || loteria} = ${loteria}</div>`
                ).join('')}
            </div>
        `;
    }

    saveDraft() {
        if (this.currentEntries.length === 0) {
            this.showToast('No hay jugadas para guardar como borrador.', 'info');
            return;
        }

        localStorage.setItem('ticketDraft', JSON.stringify(this.currentEntries));
        this.showToast('Borrador guardado correctamente.', 'success');
    }

    loadDraft() {
        const draft = localStorage.getItem('ticketDraft');

        if (draft) {
            this.currentEntries = JSON.parse(draft);
            this.renderEntries();
            this.showToast('Borrador recuperado correctamente.', 'success');
        } else {
            this.showToast('No hay borradores guardados.', 'warning');
        }
    }

    // ===== HISTORY MANAGEMENT =====
    renderHistory() {
        if (!this.elements.historyList) return;

        this.elements.historyList.innerHTML = '';

        if (this.salesHistory.length === 0) {
            this.elements.historyList.innerHTML = '<div class="text-center p-4"><p class="text-muted">No hay ventas registradas.</p></div>';
            return;
        }

        // Get filter values
        const filterDate = this.elements.filterDate?.value;
        const filterLoteria = this.elements.filterLoteria?.value;
        const searchTerm = this.elements.historySearch?.value.toLowerCase() || '';

        // Filter history
        let filteredHistory = [...this.salesHistory];

        if (filterDate) {
            filteredHistory = filteredHistory.filter(ticket => {
                const ticketDate = ticket.localDate || ticket.date.split('T')[0];
                return ticketDate === filterDate;
            });
        }

        if (filterLoteria) {
            filteredHistory = filteredHistory.filter(ticket => {
                return ticket.entries.some(entry => entry.loteria === filterLoteria);
            });
        }

        if (searchTerm) {
            filteredHistory = filteredHistory.filter(ticket => {
                return ticket.id.toLowerCase().includes(searchTerm) ||
                    ticket.entries.some(entry => 
                        entry.numero.toLowerCase().includes(searchTerm) || 
                        entry.loteria.toLowerCase().includes(searchTerm)
                    );
            });
        }

        // Sort by date (newest first)
        filteredHistory.sort((a, b) => new Date(b.date) - new Date(a.date));

        // Render history items
        filteredHistory.forEach(ticket => {
            const historyItem = this.createHistoryItem(ticket);
            this.elements.historyList.appendChild(historyItem);
        });

        if (filteredHistory.length === 0) {
            this.elements.historyList.innerHTML = '<div class="text-center p-4"><p class="text-muted">No se encontraron resultados.</p></div>';
        }
    }

    createHistoryItem(ticket) {
        const historyItem = document.createElement('div');
        historyItem.className = ticket.deleted ? 'history-item deleted-ticket' : 'history-item';

        const formattedDate = this.formatDate(ticket.date);
        const formattedTime = this.formatTime(ticket.date);

        historyItem.innerHTML = `
            <div class="d-flex justify-content-between align-items-start">
                <div>
                    <h6 class="mb-1">
                        Ticket #${ticket.id}
                        ${ticket.deleted ? '<span class="deleted-badge">ELIMINADO</span>' : ''}
                    </h6>
                    <div class="history-date">${formattedDate} ${formattedTime}</div>
                    <div class="mt-2">
                        ${ticket.entries.map(entry => `
                            <span class="badge bg-light text-dark me-1">${entry.numero}</span>
                            <span class="badge bg-secondary me-2">${entry.loteria}</span>
                            <span class="text-muted">$${this.formatCurrency(entry.valor)}</span>
                            <br>
                        `).join('')}
                    </div>
                </div>
                <div class="text-end">
                    <div class="history-total">$${this.formatCurrency(ticket.total)}</div>
                    <div class="history-actions">
                        <button class="btn btn-sm btn-outline-primary reprint-ticket" data-id="${ticket.id}">
                            <i class="bi bi-printer"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-info copy-ticket" data-id="${ticket.id}">
                            <i class="bi bi-clipboard"></i>
                        </button>
                        ${!ticket.deleted ? `
                            <button class="btn btn-sm btn-outline-danger delete-ticket" data-id="${ticket.id}">
                                <i class="bi bi-trash"></i>
                            </button>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;

        // Add event listeners
        const reprintBtn = historyItem.querySelector('.reprint-ticket');
        const copyBtn = historyItem.querySelector('.copy-ticket');
        const deleteBtn = historyItem.querySelector('.delete-ticket');

        if (reprintBtn) {
            reprintBtn.addEventListener('click', () => {
                this.generateTicket(ticket);
                this.showToast('Ticket reimpreso correctamente.', 'success');
            });
        }

        if (copyBtn) {
            copyBtn.addEventListener('click', () => {
                this.currentEntries = [...ticket.entries];
                this.renderEntries();
                document.getElementById('vender-tab').click();
                this.showToast('Ticket copiado correctamente.', 'success');
            });
        }

        if (deleteBtn) {
            deleteBtn.addEventListener('click', () => {
                if (confirm('¿Está seguro de que desea eliminar este ticket?')) {
                    const ticketIndex = this.salesHistory.findIndex(t => t.id === ticket.id);
                    if (ticketIndex !== -1) {
                        this.salesHistory[ticketIndex].deleted = true;
                        this.deletedTickets.push(this.salesHistory[ticketIndex]);
                        this.saveSalesHistory();
                        this.saveDeletedTickets();
                        this.renderHistory();
                        this.updateStats();
                        this.showToast('Ticket eliminado correctamente.', 'success');
                    }
                }
            });
        }

        return historyItem;
    }

    filterHistoryEntries() {
        this.renderHistory();
    }

    applyFilters() {
        this.renderHistory();
        this.showToast('Filtros aplicados.', 'info');
    }

    exportHistory() {
        if (this.salesHistory.length === 0) {
            this.showToast('No hay datos para exportar.', 'warning');
            return;
        }

        // Create CSV content
        let csvContent = "Ticket ID,Fecha,Hora,Número,Lotería,Valor,Total,Estado,Vendedor\n";

        this.salesHistory.forEach(ticket => {
            const formattedDate = this.formatDate(ticket.date);
            const formattedTime = this.formatTime(ticket.date);
            const status = ticket.deleted ? 'Eliminado' : 'Activo';
            const seller = ticket.user || 'Invitado';

            ticket.entries.forEach(entry => {
                csvContent += `${ticket.id},${formattedDate},${formattedTime},${entry.numero},"${entry.loteria}",${entry.valor},${ticket.total},${status},${seller}\n`;
            });
        });

        // Create blob and download
        this.downloadCSV(csvContent, `historial_ventas_${this.formatDateForInput(new Date())}.csv`);
        this.showToast('Historial exportado correctamente.', 'success');
    }

    // ===== BALANCE MANAGEMENT =====
    calculateBalance() {
        const startDate = new Date(this.elements.balanceStartDate.value);
        const endDate = new Date(this.elements.balanceEndDate.value);

        if (isNaN(startDate) || isNaN(endDate)) {
            this.showToast('Por favor seleccione fechas válidas.', 'warning');
            return;
        }

        if (startDate > endDate) {
            this.showToast('La fecha de inicio no puede ser posterior a la fecha de fin.', 'warning');
            return;
        }

        // Filter tickets by date range
        const filteredTickets = this.salesHistory.filter(ticket => {
            const ticketDate = new Date(ticket.date);
            return ticketDate >= startDate && ticketDate <= endDate && !ticket.deleted;
        });

        const filteredDeletedTickets = this.deletedTickets.filter(ticket => {
            const ticketDate = new Date(ticket.date);
            return ticketDate >= startDate && ticketDate <= endDate;
        });

        // Calculate totals
        let totalSales = 0;
        let totalTickets = filteredTickets.length;
        let totalDeleted = filteredDeletedTickets.length;

        filteredTickets.forEach(ticket => {
            totalSales += ticket.total;
        });

        // Update UI
        this.elements.balanceTotal.textContent = `$${this.formatCurrency(totalSales)}`;
        this.elements.balanceTickets.textContent = totalTickets;
        this.elements.balanceDeleted.textContent = totalDeleted;

        // Render balance table
        this.renderBalanceTable(filteredTickets, filteredDeletedTickets, startDate, endDate);

        this.showToast('Cuadre calculado correctamente.', 'success');
    }

    renderBalanceTable(tickets, deletedTickets, startDate, endDate) {
        if (!this.elements.balanceTable) return;

        this.elements.balanceTable.innerHTML = '';

        // Group tickets by date
        const ticketsByDate = {};
        const deletedTicketsByDate = {};

        tickets.forEach(ticket => {
            const dateStr = ticket.localDate || ticket.date.split('T')[0];
            if (!ticketsByDate[dateStr]) {
                ticketsByDate[dateStr] = { total: 0, count: 0 };
            }
            ticketsByDate[dateStr].total += ticket.total;
            ticketsByDate[dateStr].count++;
        });

        deletedTickets.forEach(ticket => {
            const dateStr = ticket.localDate || ticket.date.split('T')[0];
            if (!deletedTicketsByDate[dateStr]) {
                deletedTicketsByDate[dateStr] = { count: 0 };
            }
            deletedTicketsByDate[dateStr].count++;
        });

        // Get all dates in range
        const allDates = [];
        for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
            allDates.push(this.formatDateForInput(new Date(d)));
        }

        allDates.forEach(dateStr => {
            const day = ticketsByDate[dateStr] || { total: 0, count: 0 };
            const deletedDay = deletedTicketsByDate[dateStr] || { count: 0 };

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${this.formatDate(dateStr)}</td>
                <td>$${this.formatCurrency(day.total)}</td>
                <td>${day.count}</td>
                <td>${deletedDay.count}</td>
            `;
            this.elements.balanceTable.appendChild(row);
        });

        if (allDates.length === 0) {
            this.elements.balanceTable.innerHTML = '<tr><td colspan="4" class="text-center">No hay ventas en el período seleccionado.</td></tr>';
        }
    }

    exportBalance() {
        // Implementation similar to exportHistory but for balance data
        this.showToast('Función de exportar cuadre en desarrollo.', 'info');
    }

    // ===== STATISTICS =====
    generateStats() {
        const period = this.elements.statsPeriod.value;
        let startDate, endDate;

        switch (period) {
            case 'today':
                startDate = new Date();
                endDate = new Date();
                break;
            case 'week':
                startDate = new Date();
                startDate.setDate(startDate.getDate() - startDate.getDay());
                endDate = new Date();
                break;
            case 'month':
                startDate = new Date();
                startDate.setDate(1);
                endDate = new Date();
                break;
            case 'year':
                startDate = new Date();
                startDate.setMonth(0, 1);
                endDate = new Date();
                break;
            case 'custom':
                startDate = new Date(this.elements.statsCustomDate.value);
                endDate = new Date(this.elements.statsCustomDate.value);
                break;
            default:
                startDate = new Date();
                endDate = new Date();
        }

        if (isNaN(startDate) || isNaN(endDate)) {
            this.showToast('Por favor seleccione una fecha válida.', 'warning');
            return;
        }

        // Filter tickets by date range
        const filteredTickets = this.salesHistory.filter(ticket => {
            const ticketDate = new Date(ticket.date);
            return ticketDate >= startDate && ticketDate <= endDate && !ticket.deleted;
        });

        // Calculate statistics
        const numberStats = {};
        const loteriaStats = {};

        filteredTickets.forEach(ticket => {
            ticket.entries.forEach(entry => {
                // Count numbers
                if (!numberStats[entry.numero]) {
                    numberStats[entry.numero] = { count: 0, total: 0 };
                }
                numberStats[entry.numero].count++;
                numberStats[entry.numero].total += entry.valor;

                // Count lotteries
                if (!loteriaStats[entry.loteria]) {
                    loteriaStats[entry.loteria] = { count: 0, total: 0 };
                }
                loteriaStats[entry.loteria].count++;
                loteriaStats[entry.loteria].total += entry.valor;
            });
        });

        // Render statistics
        this.renderTopNumbers(numberStats);
        this.renderTopLoterias(loteriaStats);
        this.generateSalesChart(filteredTickets, startDate, endDate);

        this.showToast('Estadísticas generadas correctamente.', 'success');
    }

    renderTopNumbers(numberStats) {
        if (!this.elements.topNumbers) return;

        const topNumbers = Object.entries(numberStats)
            .sort((a, b) => b[1].total - a[1].total)
            .slice(0, 5);

        this.elements.topNumbers.innerHTML = '';
        topNumbers.forEach(([number, stats]) => {
            const item = document.createElement('div');
            item.className = 'd-flex justify-content-between align-items-center mb-2 p-2 bg-light rounded';
            item.innerHTML = `
                <span class="fw-bold">${number}</span>
                <span class="text-muted">$${this.formatCurrency(stats.total)} (${stats.count} veces)</span>
            `;
            this.elements.topNumbers.appendChild(item);
        });

        if (topNumbers.length === 0) {
            this.elements.topNumbers.innerHTML = '<p class="text-muted text-center">No hay datos disponibles</p>';
        }
    }

    renderTopLoterias(loteriaStats) {
        if (!this.elements.topLoterias) return;

        const topLoterias = Object.entries(loteriaStats)
            .sort((a, b) => b[1].total - a[1].total)
            .slice(0, 5);

        this.elements.topLoterias.innerHTML = '';
        topLoterias.forEach(([loteria, stats]) => {
            const item = document.createElement('div');
            item.className = 'd-flex justify-content-between align-items-center mb-2 p-2 bg-light rounded';
            item.innerHTML = `
                <span class="fw-bold">${loteria}</span>
                <span class="text-muted">$${this.formatCurrency(stats.total)} (${stats.count} veces)</span>
            `;
            this.elements.topLoterias.appendChild(item);
        });

        if (topLoterias.length === 0) {
            this.elements.topLoterias.innerHTML = '<p class="text-muted text-center">No hay datos disponibles</p>';
        }
    }

    generateSalesChart(tickets, startDate, endDate) {
        if (!this.elements.salesChart) return;

        // Group tickets by day
        const salesByDay = {};
        const dayCount = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;

        // Initialize all days with 0
        for (let i = 0; i < dayCount; i++) {
            const date = new Date(startDate);
            date.setDate(startDate.getDate() + i);
            const dateStr = this.formatDateForInput(date);
            salesByDay[dateStr] = 0;
        }

        // Sum sales by day
        tickets.forEach(ticket => {
            const dateStr = ticket.localDate || ticket.date.split('T')[0];
            if (salesByDay[dateStr] !== undefined) {
                salesByDay[dateStr] += ticket.total;
            }
        });

        // Prepare data for chart
        const labels = Object.keys(salesByDay).map(date => this.formatDate(date));
        const data = Object.values(salesByDay);

        // Destroy existing chart if it exists
        if (this.salesChart) {
            this.salesChart.destroy();
        }

        // Create new chart
        const ctx = this.elements.salesChart.getContext('2d');
        this.salesChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Ventas',
                    data: data,
                    backgroundColor: 'rgba(13, 110, 253, 0.2)',
                    borderColor: 'rgba(13, 110, 253, 1)',
                    borderWidth: 2,
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '$' + value.toLocaleString();
                            }
                        }
                    }
                },
                plugins: {
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return 'Ventas: $' + context.raw.toLocaleString();
                            }
                        }
                    }
                }
            }
        });
    }

    toggleStatsPeriod() {
        const period = this.elements.statsPeriod.value;
        if (period === 'custom') {
            this.elements.customDates.style.display = 'block';
        } else {
            this.elements.customDates.style.display = 'none';
        }
    }

    // ===== FAVORITES MANAGEMENT =====
    renderFavorites() {
        if (!this.elements.favoritesList) return;

        this.elements.favoritesList.innerHTML = '';

        if (this.favorites.length === 0) {
            this.elements.favoritesList.innerHTML = '<span class="text-muted">No hay números favoritos</span>';
            return;
        }

        this.favorites.forEach((fav, index) => {
            const favElement = document.createElement('span');
            favElement.className = 'favorite-number';
            favElement.innerHTML = `
                ${fav}
                <i class="bi bi-x-circle" data-index="${index}"></i>
            `;

            favElement.addEventListener('click', (e) => {
                if (e.target.classList.contains('bi-x-circle')) {
                    // Remove favorite
                    this.favorites.splice(index, 1);
                    this.saveFavorites();
                    this.renderFavorites();
                } else {
                    // Use favorite number
                    if (this.betType === 'simple') {
                        this.elements.nNumero.value = fav;
                        this.elements.nNumero.focus();
                    } else {
                        const firstInput = this.elements.nNumero1;
                        const secondInput = this.elements.nNumero2;

                        if (firstInput.value.length < 2) {
                            firstInput.value = fav;
                            firstInput.focus();
                        } else if (secondInput.value.length < 2) {
                            secondInput.value = fav;
                            secondInput.focus();
                        }
                    }
                    this.updateLimitIndicators();
                }
            });

            this.elements.favoritesList.appendChild(favElement);
        });
    }

    addToFavorites() {
        let number;

        if (this.betType === 'simple') {
            number = this.elements.nNumero.value.trim();
        } else {
            const numero1 = this.elements.nNumero1.value.trim();
            const numero2 = this.elements.nNumero2.value.trim();
            number = `${numero1}-${numero2}`;
        }

        if (!number) {
            this.showToast('No hay número para agregar a favoritos.', 'warning');
            return;
        }

        if (this.favorites.includes(number)) {
            this.showToast('Este número ya está en favoritos.', 'info');
            return;
        }

        this.favorites.push(number);
        this.saveFavorites();
        this.renderFavorites();

        this.showToast('Número agregado a favoritos.', 'success');
    }

    // ===== DATA PERSISTENCE =====
    loadSalesHistory() {
        const history = localStorage.getItem('salesHistory');
        if (history) {
            this.salesHistory = JSON.parse(history);
        }
        this.renderHistory();
    }

    saveSalesHistory() {
        localStorage.setItem('salesHistory', JSON.stringify(this.salesHistory));
    }

    loadDeletedTickets() {
        const deleted = localStorage.getItem('deletedTickets');
        if (deleted) {
            this.deletedTickets = JSON.parse(deleted);
        }
    }

    saveDeletedTickets() {
        localStorage.setItem('deletedTickets', JSON.stringify(this.deletedTickets));
    }

    loadNumberLimits() {
        const limits = localStorage.getItem('numberLimits');
        const paleLimitsData = localStorage.getItem('paleLimits');
        const lastReset = localStorage.getItem('lastResetDate');

        if (limits) {
            this.numberLimits = JSON.parse(limits);
        }
        if (paleLimitsData) {
            this.paleLimits = JSON.parse(paleLimitsData);
        }
        if (lastReset) {
            this.lastResetDate = lastReset;
        }
    }

    saveNumberLimits() {
        localStorage.setItem('numberLimits', JSON.stringify(this.numberLimits));
        localStorage.setItem('paleLimits', JSON.stringify(this.paleLimits));
        localStorage.setItem('lastResetDate', this.lastResetDate);
    }

    loadFavorites() {
        const favs = localStorage.getItem('favorites');
        if (favs) {
            this.favorites = JSON.parse(favs);
        }
        this.renderFavorites();
    }

    saveFavorites() {
        localStorage.setItem('favorites', JSON.stringify(this.favorites));
    }

    loadLotteryConfig() {
        const abbreviations = localStorage.getItem('lotteryAbbreviations');
        const closingTimes = localStorage.getItem('lotteryClosingTimes');
        const lastReset = localStorage.getItem('lastResetDate');

        if (abbreviations) {
            this.lotteryAbbreviations = { ...DEFAULT_ABBREVIATIONS, ...JSON.parse(abbreviations) };
        }
        if (closingTimes) {
            this.lotteryClosingTimes = { ...DEFAULT_CLOSING_TIMES, ...JSON.parse(closingTimes) };
        }
        if (lastReset) {
            this.lastResetDate = lastReset;
        }
    }

    saveLotteryConfig() {
        localStorage.setItem('lotteryAbbreviations', JSON.stringify(this.lotteryAbbreviations));
        localStorage.setItem('lotteryClosingTimes', JSON.stringify(this.lotteryClosingTimes));
        localStorage.setItem('lastResetDate', this.lastResetDate);
    }

    loadSettings() {
        const savedSettings = localStorage.getItem('lotterySettings');
        if (savedSettings) {
            this.settings = { ...this.settings, ...JSON.parse(savedSettings) };
        }
        this.soundEnabled = this.settings.soundNotifications;
        this.keypadEnabled = this.settings.enableKeypad;
    }

    saveSettings() {
        localStorage.setItem('lotterySettings', JSON.stringify(this.settings));
    }

    saveOfflineData() {
        if (!this.isOnline) {
            const offlineData = {
                salesHistory: this.salesHistory,
                deletedTickets: this.deletedTickets,
                numberLimits: this.numberLimits,
                paleLimits: this.paleLimits,
                favorites: this.favorites,
                settings: this.settings,
                lotteryAbbreviations: this.lotteryAbbreviations,
                lotteryClosingTimes: this.lotteryClosingTimes,
                lastResetDate: this.lastResetDate
            };
            localStorage.setItem('offlineData', JSON.stringify(offlineData));
        }
    }

    // ===== STATS UPDATE =====
    updateStats() {
        // Get today's date
        const today = new Date();
        const todayString = this.formatDateForInput(today);

        // Get week start (Sunday)
        const weekStart = new Date(today);
        weekStart.setDate(today.getDate() - today.getDay());
        const weekStartString = this.formatDateForInput(weekStart);

        // Get month start
        const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
        const monthStartString = this.formatDateForInput(monthStart);

        // Calculate stats
        let todaySales = 0;
        let todayTickets = 0;
        let weekSales = 0;
        let monthSales = 0;

        this.salesHistory.forEach(ticket => {
            const ticketDate = ticket.localDate || ticket.date.split('T')[0];

            if (ticketDate === todayString && !ticket.deleted) {
                todaySales += ticket.total;
                todayTickets++;
            }

            if (ticketDate >= weekStartString && !ticket.deleted) {
                weekSales += ticket.total;
            }

            if (ticketDate >= monthStartString && !ticket.deleted) {
                monthSales += ticket.total;
            }
        });

        // Update UI
        if (this.elements.todaySales) {
            this.elements.todaySales.textContent = `$${this.formatCurrency(todaySales)}`;
        }
        if (this.elements.todayTickets) {
            this.elements.todayTickets.textContent = todayTickets;
        }
        if (this.elements.weekSales) {
            this.elements.weekSales.textContent = `$${this.formatCurrency(weekSales)}`;
        }
        if (this.elements.monthSales) {
            this.elements.monthSales.textContent = `$${this.formatCurrency(monthSales)}`;
        }

        // Update progress bars
        this.updateProgressBars(todaySales, todayTickets, weekSales, monthSales);
    }

    updateProgressBars(todaySales, todayTickets, weekSales, monthSales) {
        const todayTarget = 1000;
        const weekTarget = 5000;
        const monthTarget = 20000;
        const ticketsTarget = 50;

        const todaySalesProgress = document.getElementById('todaySalesProgress');
        const todayTicketsProgress = document.getElementById('todayTicketsProgress');
        const weekSalesProgress = document.getElementById('weekSalesProgress');
        const monthSalesProgress = document.getElementById('monthSalesProgress');

        if (todaySalesProgress) {
            todaySalesProgress.style.width = `${Math.min(100, (todaySales / todayTarget) * 100)}%`;
        }
        if (todayTicketsProgress) {
            todayTicketsProgress.style.width = `${Math.min(100, (todayTickets / ticketsTarget) * 100)}%`;
        }
        if (weekSalesProgress) {
            weekSalesProgress.style.width = `${Math.min(100, (weekSales / weekTarget) * 100)}%`;
        }
        if (monthSalesProgress) {
            monthSalesProgress.style.width = `${Math.min(100, (monthSales / monthTarget) * 100)}%`;
        }
    }

    // ===== LOTTERY MANAGEMENT =====
    checkClosedLotteries() {
        const now = new Date();
        const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        const closedLotteries = [];

        // Update lottery selection items to show closed status
        if (this.elements.lotteryCheckboxes) {
            const lotteryItems = this.elements.lotteryCheckboxes.querySelectorAll('.lottery-selection-item');
            lotteryItems.forEach(item => {
                const checkbox = item.querySelector('input[type="checkbox"]');
                const loteria = checkbox.value;
                const closingTime = this.lotteryClosingTimes[loteria] || '20:00';

                if (currentTime > closingTime) {
                    item.classList.add('closed');
                    checkbox.disabled = true;
                    closedLotteries.push(loteria);
                } else {
                    item.classList.remove('closed');
                    checkbox.disabled = false;
                }
            });
        }

        // Update selected lotteries to remove closed ones
        this.selectedLoterias = this.selectedLoterias.filter(loteria => !closedLotteries.includes(loteria));
        this.updateSelectedLoterias();

        // Show indicator if any selected lotteries are closed
        if (this.elements.lotteryClosedIndicator) {
            if (closedLotteries.length > 0) {
                this.elements.lotteryClosedIndicator.textContent = `Las siguientes loterías están cerradas: ${closedLotteries.join(', ')}`;
                this.elements.lotteryClosedIndicator.style.display = 'block';
            } else {
                this.elements.lotteryClosedIndicator.style.display = 'none';
            }
        }
    }

    checkAndResetDailyLimits() {
        const today = new Date();
        const todayString = this.formatDateForInput(today);

        // Check if we need to reset the limits
        if (!this.lastResetDate || this.lastResetDate !== todayString) {
            // Reset daily limits
            this.numberLimits = {};
            this.paleLimits = {};
            this.lastResetDate = todayString;
            this.saveNumberLimits();
            this.saveLotteryConfig();

            // Show notification to user
            this.showToast('Límites diarios restablecidos', 'info');
        }
    }

    // ===== BACKUP MANAGEMENT =====
    scheduleAutoBackup() {
        // Schedule backup every 24 hours
        setInterval(() => {
            if (this.settings.autoBackup) {
                this.performBackup(false);
            }
        }, 24 * 60 * 60 * 1000);
    }

    performBackup(showMessage = true) {
        // Create backup data
        const backupData = {
            salesHistory: this.salesHistory,
            deletedTickets: this.deletedTickets,
            numberLimits: this.numberLimits,
            paleLimits: this.paleLimits,
            favorites: this.favorites,
            settings: this.settings,
            lotteryAbbreviations: this.lotteryAbbreviations,
            lotteryClosingTimes: this.lotteryClosingTimes,
            lastResetDate: this.lastResetDate,
            timestamp: new Date().toISOString()
        };

        // Save to localStorage
        localStorage.setItem('lotteryBackup', JSON.stringify(backupData));

        if (showMessage) {
            this.showToast('Copia de seguridad realizada correctamente.', 'success');
        }

        // Show backup status
        if (this.elements.backupStatus) {
            this.elements.backupStatus.classList.add('show');
            setTimeout(() => {
                this.elements.backupStatus.classList.remove('show');
            }, 3000);
        }
    }

    // ===== UTILITY FUNCTIONS =====
    formatCurrency(value) {
        return Number(value).toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    formatDateForInput(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('es-ES');
    }

    formatTime(dateString) {
        const date = new Date(dateString);
        return date.toLocaleTimeString('es-ES');
    }

    generateTicketId() {
        const now = new Date();
        const year = now.getFullYear().toString().slice(-2);
        const month = (now.getMonth() + 1).toString().padStart(2, '0');
        const day = now.getDate().toString().padStart(2, '0');
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const seconds = now.getSeconds().toString().padStart(2, '0');
        const random = Math.floor(Math.random() * 100).toString().padStart(2, '0');

        return `${year}${month}${day}${hours}${minutes}${seconds}${random}`;
    }

    showToast(message, type = 'info') {
        const toastContainer = document.getElementById('toastContainer');
        if (!toastContainer) return;

        const toast = document.createElement('div');
        toast.className = `toast align-items-center text-white bg-${type} border-0`;
        toast.setAttribute('role', 'alert');
        toast.setAttribute('aria-live', 'assertive');
        toast.setAttribute('aria-atomic', 'true');

        toast.innerHTML = `
            <div class="d-flex">
                <div class="toast-body">
                    ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
        `;

        toastContainer.appendChild(toast);

        const bsToast = new bootstrap.Toast(toast);
        bsToast.show();

        // Remove toast after it's hidden
        toast.addEventListener('hidden.bs.toast', () => {
            toast.remove();
        });
    }

    playSound(type) {
        if (!this.soundEnabled) return;

        // Create audio context
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            // Connect nodes
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            // Set sound based on type
            switch (type) {
                case 'add':
                    oscillator.frequency.value = 800;
                    gainNode.gain.value = 0.1;
                    oscillator.start();
                    oscillator.stop(audioContext.currentTime + 0.1);
                    break;
                case 'delete':
                    oscillator.frequency.value = 400;
                    gainNode.gain.value = 0.1;
                    oscillator.start();
                    oscillator.stop(audioContext.currentTime + 0.1);
                    break;
                case 'clear':
                    oscillator.frequency.value = 300;
                    gainNode.gain.value = 0.1;
                    oscillator.start();
                    oscillator.stop(audioContext.currentTime + 0.2);
                    break;
                case 'success':
                    oscillator.frequency.value = 1000;
                    gainNode.gain.value = 0.1;
                    oscillator.start();
                    oscillator.stop(audioContext.currentTime + 0.3);
                    break;
            }
        } catch (error) {
            console.log('Audio not supported:', error);
        }
    }

    downloadCSV(csvContent, filename) {
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    debounce(func, wait) {
        let timeout;
        return function(...args) {
            const context = this;
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(context, args), wait);
        };
    }

    // ===== LOADING STATES =====
    showLoading() {
        if (this.elements.loadingSpinner) {
            this.elements.loadingSpinner.classList.add('show');
        }
    }

    hideLoading() {
        if (this.elements.loadingSpinner) {
            this.elements.loadingSpinner.classList.remove('show');
        }
    }
}

// ===== APPLICATION INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    // Initialize the lottery application
    window.lotteryApp = new LotteryApp();
});

// ===== GLOBAL ERROR HANDLING =====
window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
    if (window.lotteryApp) {
        window.lotteryApp.showToast('Ha ocurrido un error inesperado', 'danger');
    }
});

// ===== SERVICE WORKER REGISTRATION (for PWA capabilities) =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}