const {app} = require('./server');
const { loadUsers, saveUsers, loadStudents, saveStudents} = require('./userModel');

//routes

//render
app.get('/login', (req ,res)=>{
    res.render('login');
});
let loggedInUser = null;
//username, password
app.post('/login',(req ,res)=>{
    const {username, password} = req.body;
    if(!username || !password){
        res.json({message:"username, password are required"});
    }
    const check = loadUsers().find(u=>u.username==username && u.password==password);
    if(!check){
        // res.json({message:"user not found"});
        res.render("login");
    }
    loggedInUser = check;
    res.render('index');
});  

//render
app.get('/register',(req ,res)=>{
    res.render('register');
});  

//username, password, fullname, email, role
app.post('/register', (req ,res) => {
    const {username, password, fullname, email, role} = req.body;
    if (!username || !password || !fullname || !email || !role) {
        return res.render('register', {message: "All fields are required"});
    }

    const users = loadUsers();
    const check = users.find(u => u.username === username || u.email === email);
    if (check) {
        return res.render('register', { message: "Username or Email already exists" });
    }

    let newId = 1; 
    if (users.length > 0) {
        const lastUser = users[users.length - 1];
        newId = lastUser.id + 1;
    }
    const newUser = {
        id: newId,
        username,
        password,
        fullname,
        email,
        role
    };
    users.push(newUser);
    saveUsers(users);
    res.render('index', { message: "User registered successfully!" });
});

app.get('/logout', (req, res) => {
    loggedInUser = null; 
    res.render('login', { message: "You have been logged out" });
});

app.get('/add-student',(req ,res)=>{res.render('add-student',{page:"add-student",message:null})});

//firstname, lastname, email, age, course, status
app.post('/add-student', (req, res) => {
    const { firstname, lastname, email, age, course, status } = req.body;

    if (!firstname || !lastname || !email || !age || !course || !status) {
        return res.render('add-student', { message: "All fields are required" });
    }

    let students = loadStudents();
    let newId = students.length > 0 ? students[students.length - 1].id + 1 : 1;
    const newStudent = {
        id: newId,
        firstname,
        lastname,
        email,
        age,
        course,
        status
    };
    try{
        students.push(newStudent);
        saveStudents(students);
        res.render('students', { message: "Student added successfully!", students });
    }catch (error){
        res.render('students', { message: "error adding student please try again!"});
    }
});

app.get('/students', (req, res) => {
    let students = loadStudents();
    let filteredStudents = students.map(s => ({
        firstname: s.firstname,
        lastname: s.lastname,
        email: s.email
    }));
    res.render('view-students', { students: filteredStudents });
});

app.get('/users', (req, res) => {
    const users = loadUsers();
    const filteredUsers = users.map(u => ({
        fullname: u.fullname, 
        email: u.email,
        username: u.username
    }));
    res.render('manage-users', { users: filteredUsers });
});

app.post('/delete-user/:id', (req, res) => {
    let users = loadUsers();
    const userId = parseInt(req.params.id);
    if (!userId) {
        return res.render('users', { message: "Invalid id"});
    }
    const user = users.find(u => u.id === userId);
    if (!user) {
    return res.render('users', { message: "User not found!", users });
    }
    users = users.filter(u => u.id !== userId);
    saveUsers(users);
    res.render('users', { message: "User deleted successfully!", users });
});

app.get('/edit-student/:id', (req, res) => {
    const students = loadStudents();
    const studentId = parseInt(req.params.id);
    const student = students.find(s => s.id === studentId);
    if (!student) {
        return res.render('view-students', { message: "Student not found"});
    }
    res.render('edit-student');
});

app.post('/edit-student/:id', (req, res) => {
    let students = loadStudents();
    const studentId = parseInt(req.params.id);
    const { firstname, lastname, email, age, course, status } = req.body;
    const studentIndex = students.findIndex(s => s.id === studentId);
    if (studentIndex === -1) {
        return res.render('view-students', { message: "Student not found"});
    }

    students[studentIndex] = {
        id: studentId,
        firstname,
        lastname,
        email,
        age,
        course,
        status
    };
    saveStudents(students);
    res.render('edit-student', { message: "Student updated successfully!"});
});

app.post('/delete-student/:id', (req, res) => {
    let students = loadStudents();
    const studentId = parseInt(req.params.id);
    students = students.filter(s => s.id !== studentId);
    saveStudents(students);
    res.render('students', { message: "Student deleted successfully!"});
})


module.exports = {endpoints};