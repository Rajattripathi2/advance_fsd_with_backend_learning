// callback.js
// Examples demonstrating Node-style error-first callbacks

// Example 1: simple error-first async function
function fetchData(id, callback) {
    setTimeout(() => {
        if (typeof id !== 'number' || id <= 0) return callback(new Error('Invalid id'));
        callback(null, { id, name: 'Item ' + id });
    }, 100);
}

// Usage
fetchData(1, (err, data) => {
    if (err) return console.error('Error:', err.message);
    console.log('Data:', data);
});

// Example 2: chained callbacks (shows how nesting can grow)
function step1(value, cb) { setTimeout(() => cb(null, value + 1), 50); }
function step2(value, cb) { setTimeout(() => cb(null, value * 2), 50); }
function step3(value, cb) { setTimeout(() => cb(null, value - 3), 50); }

function runSteps(initial, cb) {
    step1(initial, (err, r1) => {
        if (err) return cb(err);
        step2(r1, (err, r2) => {
            if (err) return cb(err);
            step3(r2, (err, r3) => {
                if (err) return cb(err);
                cb(null, r3);
            });
        });
    });
}

runSteps(5, (err, result) => {
    if (err) return console.error('Steps error:', err);
    console.log('Result:', result);
});

// Example 3: promisify a callback API
const { promisify } = require('util');
const fetchDataAsync = promisify(fetchData);

fetchDataAsync(2)
    .then(data => console.log('Async data:', data))
    .catch(err => console.error('Async error:', err.message));

// Export core helpers
// --- User lookup examples ---

const users = [
    { id: 1, username: 'alice', email: 'alice@example.com' },
    { id: 2, username: 'bob', email: 'bob@example.com' },
    { id: 3, username: 'carol', email: 'carol@example.com' }
];

function getUserById(id, callback) {
    setTimeout(() => {
        if (typeof id !== 'number' || id <= 0) return callback(new Error('Invalid id'));
        const user = users.find(u => u.id === id);
        if (!user) return callback(new Error('User not found'));
        callback(null, user);
    }, 80);
}

function getUserByUsername(username, callback) {
    setTimeout(() => {
        if (!username || typeof username !== 'string') return callback(new Error('Invalid username'));
        const user = users.find(u => u.username === username);
        if (!user) return callback(new Error('User not found'));
        callback(null, user);
    }, 80);
}

function getProfile(userId, callback) {
    getUserById(userId, (err, user) => {
        if (err) return callback(err);
        setTimeout(() => {
            callback(null, { userId: user.id, displayName: user.username.toUpperCase(), bio: 'This is a bio.' });
        }, 60);
    });
}

// Promisified helpers
const { promisify } = require('util');
const getUserByIdAsync = promisify(getUserById);
const getProfileAsync = promisify(getProfile);

// Example usages
getUserById(2, (err, user) => {
    if (err) return console.error('getUserById error:', err.message);
    console.log('getUserById:', user);
});

getUserByUsername('alice', (err, user) => {
    if (err) return console.error('getUserByUsername error:', err.message);
    console.log('getUserByUsername:', user);
});

getProfile(3, (err, profile) => {
    if (err) return console.error('getProfile error:', err.message);
    console.log('getProfile:', profile);
});

// Promisified usage
getUserByIdAsync(1)
    .then(u => getProfileAsync(u.id))
    .then(p => console.log('Promisified profile:', p))
    .catch(err => console.error('Promisified error:', err.message));

module.exports = {
    fetchData,
    runSteps,
    getUserById,
    getUserByUsername,
    getProfile,
    getUserByIdAsync,
    getProfileAsync
};