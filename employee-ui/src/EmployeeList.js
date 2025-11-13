//import React, { useEffect, useState } from "react";
//import { getEmployees } from "./services/EmployeeService";

//function EmployeeList() {
//  const [employees, setEmployees] = useState([]);

//  useEffect(() => {
//    getEmployees()
//      .then(data => setEmployees(data))
//      .catch(error => console.error("Error fetching employees:", error));
//  }, []);

//  return (
//    <div>
//      <h2>Employee List</h2>
//      {employees.length === 0 ? (
//        <p>No employees found.</p>
//      ) : (
//        <ul>
//          {employees.map(emp => (
//            <li key={emp.id}>
//              {emp.name} — {emp.department} — ₹{emp.salary}
//            </li>
//          ))}
//        </ul>
//      )}
//    </div>
//  );
//}

//export default EmployeeList;
import React, { useEffect, useState } from "react";
import {
    getEmployees,
    addEmployee,
    updateEmployee,
    deleteEmployee
} from "./services/EmployeeService";

function EmployeeList() {
    const [employees, setEmployees] = useState([]);
    const [name, setName] = useState("");
    const [department, setDepartment] = useState("");
    const [salary, setSalary] = useState("");

    const [editId, setEditId] = useState(null);
    const [editName, setEditName] = useState("");
    const [editDept, setEditDept] = useState("");
    const [editSalary, setEditSalary] = useState("");

    useEffect(() => {
        loadEmployees();
    }, []);

    async function loadEmployees() {
        const data = await getEmployees();
        setEmployees(data);
    }

    async function handleAdd() {
        if (!name || !department || !salary) {
            alert("Please fill all fields");
            return;
        }

        await addEmployee({
            name,
            department,
            salary: parseFloat(salary)
        });

        setName("");
        setDepartment("");
        setSalary("");
        loadEmployees();
    }

    function startEdit(emp) {
        setEditId(emp.id);
        setEditName(emp.name);
        setEditDept(emp.department);
        setEditSalary(emp.salary);
    }

    async function handleUpdate() {
        await updateEmployee(editId, {
            id: editId,
            name: editName,
            department: editDept,
            salary: parseFloat(editSalary)
        });

        setEditId(null);
        loadEmployees();
    }

    async function handleDelete(id) {
        await deleteEmployee(id);
        loadEmployees();
    }

    return (
        <div style={{ padding: "20px" }}>
            <h2>Employee List</h2>

            {/* Add Employee */}
            <div style={{ marginBottom: "20px" }}>
                <h3>Add Employee</h3>
                <input
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />{" "}
                <input
                    placeholder="Department"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                />{" "}
                <input
                    placeholder="Salary"
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                />{" "}
                <button onClick={handleAdd}>Add</button>
            </div>

            {/* Employee List */}
            <ul>
                {employees.map((emp) => (
                    <li key={emp.id} style={{ marginBottom: "10px" }}>
                        {editId === emp.id ? (
                            // Editable row
                            <>
                                <input
                                    value={editName}
                                    onChange={(e) => setEditName(e.target.value)}
                                />{" "}
                                <input
                                    value={editDept}
                                    onChange={(e) => setEditDept(e.target.value)}
                                />{" "}
                                <input
                                    value={editSalary}
                                    onChange={(e) => setEditSalary(e.target.value)}
                                />{" "}
                                <button onClick={handleUpdate}>Save</button>
                                <button onClick={() => setEditId(null)}>Cancel</button>
                            </>
                        ) : (
                            // Normal row
                            <>
                                {emp.name} — {emp.department} — ₹{emp.salary}{" "}
                                <button onClick={() => startEdit(emp)}>Edit</button>{" "}
                                <button onClick={() => handleDelete(emp.id)}>Delete</button>
                            </>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default EmployeeList;

