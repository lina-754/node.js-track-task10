const fs = require('fs');
const path = require('path');

const usersFile = path.join(__dirname, 'data', 'users.json');
const studentsFile = path.join(__dirname, 'data', 'students.json');

function loadUsers() {
    if (!fs.existsSync(usersFile)) {
        return [];
    }
    const data = fs.readFileSync(usersFile, 'utf-8');
    return JSON.parse(data);
}

function saveUsers(users) {
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
}


function loadStudents() {
    if (!fs.existsSync(studentsFile)) {
        return [];
    }
    const data = fs.readFileSync(studentsFile, 'utf-8');
    return JSON.parse(data);
}

function saveStudents(users) {
    fs.writeFileSync(studentsFile, JSON.stringify(users, null, 2));
}

module.exports = { loadUsers, saveUsers, loadStudents, saveStudents};
