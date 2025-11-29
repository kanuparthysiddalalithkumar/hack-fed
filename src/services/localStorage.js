// LocalStorage service for managing app data
const STORAGE_KEYS = {
    USERS: 'donation_users',
    ITEMS: 'donation_items',
    REQUESTS: 'donation_requests',
    DRIVES: 'donation_drives',
    SUCCESS_STORIES: 'donation_success_stories'
};

// Initialize storage with default data if not exists
const initializeStorage = () => {
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
        const defaultData = {
            users: [
                { id: "1", name: "Admin User", email: "admin@example.com", password: "password123", role: "admin" },
                { id: "2", name: "Rajesh Kumar", email: "rajesh.kumar@gmail.com", password: "password123", role: "donor" },
                { id: "3", name: "Priya Sharma", email: "priya.sharma@gmail.com", password: "password123", role: "recipient" },
                { id: "4", name: "Amit Patel", email: "amit.patel@gmail.com", password: "password123", role: "donor" },
                { id: "5", name: "Lavanya", email: "lavanya@gmail.com", password: "password123", role: "donor" },
                { id: "6", name: "Vikram Singh", email: "vikram.singh@gmail.com", password: "password123", role: "donor" },
                { id: "7", name: "Ananya Iyer", email: "ananya.iyer@gmail.com", password: "password123", role: "recipient" },
                { id: "8", name: "Arjun Mehta", email: "arjun.mehta@gmail.com", password: "password123", role: "donor" },
                { id: "9", name: "Kavya Nair", email: "kavya.nair@gmail.com", password: "password123", role: "recipient" },
                { id: "10", name: "Rohan Gupta", email: "rohan.gupta@gmail.com", password: "password123", role: "donor" }
            ],
            items: [
                { id: "1", donorId: "2", name: "Rice Bags", category: "food", quantity: 50, description: "25kg rice bags for families in need", status: "approved", date: "2025-11-20" },
                { id: "2", donorId: "4", name: "Winter Blankets", category: "clothes", quantity: 30, description: "Warm blankets for winter season", status: "approved", date: "2025-11-22" },
                { id: "3", donorId: "5", name: "School Supplies", category: "education", quantity: 100, description: "Notebooks, pens, and pencils for students", status: "approved", date: "2025-11-23" },
                { id: "4", donorId: "6", name: "Cooking Oil", category: "food", quantity: 20, description: "5L cooking oil bottles", status: "approved", date: "2025-11-24" },
                { id: "5", donorId: "8", name: "Children's Clothes", category: "clothes", quantity: 40, description: "Gently used children's clothing", status: "approved", date: "2025-11-25" },
                { id: "6", donorId: "10", name: "Medical Kits", category: "medical", quantity: 15, description: "First aid kits with basic medicines", status: "approved", date: "2025-11-26" },
                { id: "7", donorId: "2", name: "Dal Packets", category: "food", quantity: 60, description: "1kg dal packets - mixed varieties", status: "approved", date: "2025-11-27" },
                { id: "8", donorId: "5", name: "Women's Sarees", category: "clothes", quantity: 25, description: "Traditional sarees in good condition", status: "pending", date: "2025-11-28" }
            ],
            requests: [
                { id: "1", recipientId: "3", itemId: "1", itemName: "Rice Bags", quantity: 5, reason: "Need rice for family of 6 members", status: "approved", date: "2025-11-21" },
                { id: "2", recipientId: "7", itemId: "2", itemName: "Winter Blankets", quantity: 3, reason: "Winter is approaching, need blankets", status: "approved", date: "2025-11-23" },
                { id: "3", recipientId: "9", itemId: "3", itemName: "School Supplies", quantity: 10, reason: "Children need school supplies for new semester", status: "approved", date: "2025-11-24" },
                { id: "4", recipientId: "3", itemId: "4", itemName: "Cooking Oil", quantity: 2, reason: "Cooking oil for monthly needs", status: "pending", date: "2025-11-25" },
                { id: "5", recipientId: "7", itemId: "5", itemName: "Children's Clothes", quantity: 5, reason: "Clothes for my three children", status: "approved", date: "2025-11-26" }
            ],
            drives: [
                { id: "1", title: "Kerala Flood Relief 2025", description: "Collecting essential items for flood-affected families in Kerala", startDate: "2025-11-01", endDate: "2025-12-15", status: "active" },
                { id: "2", title: "Winter Warmth Campaign", description: "Distributing blankets and warm clothes to homeless in Delhi", startDate: "2025-11-10", endDate: "2025-12-31", status: "active" },
                { id: "3", title: "Education for All", description: "Providing school supplies to underprivileged children", startDate: "2025-11-15", endDate: "2025-12-20", status: "active" }
            ],
            successStories: [
                { id: "1", name: "Lakshmi Devi", story: "Thanks to the donation platform, my children received school supplies. Now they can study without worrying about books and stationery.", location: "Mumbai, Maharashtra", image: "https://via.placeholder.com/150" },
                { id: "2", name: "Ramesh Kumar", story: "The winter blankets we received helped our family stay warm during the cold nights. We are forever grateful.", location: "Delhi, NCR", image: "https://via.placeholder.com/150" },
                { id: "3", name: "Meera Iyer", story: "During the flood, we lost everything. The food packets and medical kits we received were lifesaving.", location: "Kochi, Kerala", image: "https://via.placeholder.com/150" }
            ]
        };

        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(defaultData.users));
        localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(defaultData.items));
        localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(defaultData.requests));
        localStorage.setItem(STORAGE_KEYS.DRIVES, JSON.stringify(defaultData.drives));
        localStorage.setItem(STORAGE_KEYS.SUCCESS_STORIES, JSON.stringify(defaultData.successStories));
    }
};

// Helper to generate unique IDs
const generateId = () => {
    return Math.random().toString(36).substr(2, 9);
};

// Generic CRUD operations
const storage = {
    // Get all items from a collection with optional filtering
    getAll: (key, filter = {}) => {
        const data = JSON.parse(localStorage.getItem(key) || '[]');
        if (Object.keys(filter).length === 0) return data;

        return data.filter(item => {
            return Object.keys(filter).every(filterKey => {
                return item[filterKey] === filter[filterKey];
            });
        });
    },

    // Get single item by ID
    getById: (key, id) => {
        const data = JSON.parse(localStorage.getItem(key) || '[]');
        return data.find(item => item.id === id || item._id === id);
    },

    // Create new item
    create: (key, item) => {
        const data = JSON.parse(localStorage.getItem(key) || '[]');
        const newItem = { ...item, id: item.id || generateId() };
        data.push(newItem);
        localStorage.setItem(key, JSON.stringify(data));
        return newItem;
    },

    // Update existing item
    update: (key, id, updates) => {
        const data = JSON.parse(localStorage.getItem(key) || '[]');
        const index = data.findIndex(item => item.id === id || item._id === id);
        if (index !== -1) {
            data[index] = { ...data[index], ...updates };
            localStorage.setItem(key, JSON.stringify(data));
            return data[index];
        }
        return null;
    },

    // Delete item
    delete: (key, id) => {
        const data = JSON.parse(localStorage.getItem(key) || '[]');
        const filtered = data.filter(item => item.id !== id && item._id !== id);
        localStorage.setItem(key, JSON.stringify(filtered));
        return true;
    }
};

// API-like interface for each collection
export const localStorageAPI = {
    // Initialize storage on app load
    init: initializeStorage,

    // Users
    users: {
        getAll: (filter) => Promise.resolve(storage.getAll(STORAGE_KEYS.USERS, filter)),
        getById: (id) => Promise.resolve(storage.getById(STORAGE_KEYS.USERS, id)),
        create: (user) => Promise.resolve(storage.create(STORAGE_KEYS.USERS, user)),
        update: (id, updates) => Promise.resolve(storage.update(STORAGE_KEYS.USERS, id, updates)),
        delete: (id) => Promise.resolve(storage.delete(STORAGE_KEYS.USERS, id))
    },

    // Items
    items: {
        getAll: (filter) => Promise.resolve(storage.getAll(STORAGE_KEYS.ITEMS, filter)),
        getById: (id) => Promise.resolve(storage.getById(STORAGE_KEYS.ITEMS, id)),
        create: (item) => Promise.resolve(storage.create(STORAGE_KEYS.ITEMS, item)),
        update: (id, updates) => Promise.resolve(storage.update(STORAGE_KEYS.ITEMS, id, updates)),
        delete: (id) => Promise.resolve(storage.delete(STORAGE_KEYS.ITEMS, id))
    },

    // Requests
    requests: {
        getAll: (filter) => Promise.resolve(storage.getAll(STORAGE_KEYS.REQUESTS, filter)),
        getById: (id) => Promise.resolve(storage.getById(STORAGE_KEYS.REQUESTS, id)),
        create: (request) => Promise.resolve(storage.create(STORAGE_KEYS.REQUESTS, request)),
        update: (id, updates) => Promise.resolve(storage.update(STORAGE_KEYS.REQUESTS, id, updates)),
        delete: (id) => Promise.resolve(storage.delete(STORAGE_KEYS.REQUESTS, id))
    },

    // Drives
    drives: {
        getAll: () => Promise.resolve(storage.getAll(STORAGE_KEYS.DRIVES)),
        create: (drive) => Promise.resolve(storage.create(STORAGE_KEYS.DRIVES, drive)),
        delete: (id) => Promise.resolve(storage.delete(STORAGE_KEYS.DRIVES, id))
    },

    // Success Stories
    successStories: {
        getAll: () => Promise.resolve(storage.getAll(STORAGE_KEYS.SUCCESS_STORIES))
    }
};

export default localStorageAPI;
