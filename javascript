// CLI Employee Management System
// Run using: node employeeManager.js

const readline = require('readline');

// Create readline interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let employees = []; // Store employees in an array

function showMenu() {
  console.log(`
==============================
 Employee Management System
==============================
1. Add Employee
2. View All Employees
3. Remove Employee by ID
4. Exit
`);
  rl.question("Enter your choice: ", handleMenu);
}

function handleMenu(choice) {
  switch (choice.trim()) {
    case "1":
      addEmployee();
      break;
    case "2":
      listEmployees();
      break;
    case "3":
      removeEmployee();
      break;
    case "4":
      console.log("Exiting... 👋");
      rl.close();
      break;
    default:
      console.log("❌ Invalid choice. Try again.");
      showMenu();
  }
}

function addEmployee() {
  rl.question("Enter Employee ID: ", (id) => {
    rl.question("Enter Employee Name: ", (name) => {
      employees.push({ id, name });
      console.log(`✅ Employee added: ${name} (ID: ${id})`);
      showMenu();
    });
  });
}

function listEmployees() {
  console.log("\n📋 Employee List:");
  if (employees.length === 0) {
    console.log("No employees found.");
  } else {
    employees.forEach((emp, index) => {
      console.log(`${index + 1}. ${emp.name} (ID: ${emp.id})`);
    });
  }
  showMenu();
}

function removeEmployee() {
  rl.question("Enter Employee ID to remove: ", (id) => {
    const index = employees.findIndex(emp => emp.id === id);
    if (index !== -1) {
      console.log(`🗑️ Removed Employee: ${employees[index].name}`);
      employees.splice(index, 1);
    } else {
      console.log("❌ Employee not found!");
    }
    showMenu();
  });
}

// Start program
showMenu();
