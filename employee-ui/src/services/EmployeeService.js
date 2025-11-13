import React, { useEffect, useState } from "react";
//const API_URL = "http://localhost:5163/api/Employees";

//export async function getEmployees() {
//  const response = await fetch(API_URL);
//  return await response.json();
//}

//export async function addEmployee(employee) {
//  const response = await fetch(API_URL, {
//    method: "POST",
//    headers: {
//      "Content-Type": "application/json"
//    },
//    body: JSON.stringify(employee)
//  });
//  return await response.json();
//}
const API_URL = "http://localhost:5163/api/Employees";
// update 5163 if your API runs on another port

export async function getEmployees() {
    const response = await fetch(API_URL);
    return await response.json();
}

export async function addEmployee(employee) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(employee)
    });
    return await response.json();
}

export async function updateEmployee(id, employee) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(employee)
    });

    // If API returns no content (status 204), don't try to parse JSON
    if (response.status === 204) {
        return;
    }

    return response.json();
}


export async function deleteEmployee(id) {
    return fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });
}


