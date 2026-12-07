// TASK 1: LOAD DATA FROM LOCALSTORAGE
// ==================================================
// 1. Create an array named 'students'.
// 2. Retrieve saved data from LocalStorage using the key "students".
// 3. Convert the JSON string into a JavaScript array using JSON.parse().
// 4. If no saved data exists, use an empty array.
// Hint: localStorage.getItem(), JSON.parse(), ||


// ==================================================
// TASK 2: CALCULATE GRADE
// ==================================================
// Create getGrade(average).
// Return a grade based on these conditions:
// Average >= 80 : A+
// Average >= 70 : A
// Average >= 60 : A-  
// Average >= 50 : B
// Average >= 40 : C
// Otherwise     : F
// Hint: if, else if, else, return


// ==================================================
// TASK 3: SAVE DATA TO LOCALSTORAGE
// ==================================================
// Create saveData().
// Save the 'students' array in LocalStorage using key "students".
// Convert the array into a JSON string before saving.
// Hint: localStorage.setItem(), JSON.stringify()


// ==================================================
// TASK 4: ADD A NEW STUDENT RESULT
// ==================================================
// Create addStudent(event).
//
// Step 1: Prevent the form's default submission behaviour
//         so that the page does not reload.
// Hint: event.preventDefault()
//
// Step 2: Get values from these input elements:
//         studentName, studentId, english, math, computer.
//         Use document.getElementById() and .value.
//         Use trim() for the Name and ID.
//
// Step 3: Select the element with ID "message".
//
// Step 4: Check whether any input is empty.
//         If so, show "Please fill in all fields."
//         and stop the function using return.
// Hint: if, ===, ||
//
// Step 5: Convert the three marks into numbers.
// Hint: Number()
//
// Step 6: Validate the marks.
//         Each mark must be a finite number between 0 and 100.
//         If invalid, show "Marks must be between 0 and 100."
//         and stop the function.
// Hint: Number.isFinite(), <, >, ||, !
//
// Step 7: Check whether the Student ID already exists.
//         If it exists, show "This Student ID already exists."
//         and stop the function.
// Hint: students.find(), Arrow Function, toLowerCase()
//
// Step 8: Create an array containing the three subject marks.
//         Use reduce() to calculate total marks.
//         Calculate average = total / number of subjects.
//         Call getGrade() to calculate the grade.
// Hint: reduce((sum, mark) => sum + mark, 0)
//
// Step 9: Create a student object with these exact properties:
//         name, id, marks, total, average, grade.
//
// Step 10: Add the student object to the students array.
//          Hint: push()
//
// Step 11: Call saveData().
//
// Step 12: Reset the form so that all fields become empty.
//          Hint: form.reset()
//
// Step 13: Show "Student result added successfully!"
//
// Step 14: Call displayStudents() to refresh the table.


// ==================================================
// TASK 5: DISPLAY STUDENT RESULTS
// ==================================================
// Create displayStudents().
//
// Step 1: Select the table body with ID "resultTable".
//
// Step 2: Clear all existing rows from the table.
//         Hint: innerHTML = ""
//
// Step 3: Get the search text from "searchInput".
//         Convert it to lowercase using toLowerCase().
//
// Step 4: Get the selected grade from "gradeFilter".
//
// Step 5: Use filter() on the students array to create
//         a new array named filteredStudents.
//         A student matches the search if their name OR ID
//         contains the search text.
//         A student matches the grade if the selected grade
//         is "All" OR the student's grade matches it.
//         Return true only if both conditions are satisfied.
// Hint: filter(), includes(), toLowerCase(), ||, &&
//
// Step 6: Use forEach() to go through filteredStudents.
//         For each student:
//         - Create a table row (<tr>).
//         - Create six table cells (<td>) for Name, ID,
//           Total, Average, Grade and Action.
//         - Put the corresponding student values into cells.
// Hint: document.createElement(), textContent, toFixed(2)
//
// Step 7: Create a Delete button for each student.
//         Set its text to "Delete" and class to "delete-btn".
//         Add a click event listener that calls
//         deleteStudent() with that student's ID.
// Hint: addEventListener("click", function() { ... })
//
// Step 8: Append the Delete button to the Action cell.
//         Append all six cells to the row.
//         Append the row to the table body.
// Hint: appendChild() or append()
//
// Step 9: Calculate the sum of all students' total marks
//         using reduce().
//         Calculate class average by dividing that sum by
//         (number of students * 3).
//         If there are no students, class average should be 0.
// Hint: reduce(), students.length, Ternary Operator (? :)
//
// Step 10: Show total number of students and class average
//          inside the element with ID "summary".
//          Display the average up to two decimal places.
// Example: Total Students: 3 | Class Average: 75.50


// ==================================================
// TASK 6: DELETE STUDENT RESULT
// ==================================================
// Create deleteStudent(id).
//
// Step 1: Find the student whose ID matches the given ID.
// Hint: find()
//
// Step 2: If no student is found, stop the function.
//
// Step 3: Ask for confirmation before deleting.
//         Example: "Delete result of Rahim?"
// Hint: confirm()
//
// Step 4: If the user confirms:
//         - Use filter() to create a new array without
//           the selected student.
//         - Update the students array.
//         - Call saveData().
//         - Call displayStudents().
// Hint: filter()


// ==================================================
// TASK 7: EVENT HANDLING
// ==================================================
// Step 1: Select the form with ID "resultForm".
//         Add a "submit" event listener to call addStudent().
//
// Step 2: Select the input with ID "searchInput".
//         Add an "input" event listener to call displayStudents()
//         whenever the user types or changes the search text.
//
// Step 3: Select the dropdown with ID "gradeFilter".
//         Add a "change" event listener to call displayStudents()
//         whenever the selected grade changes.
// Hint: addEventListener()


// ==================================================
// TASK 8: INITIAL DISPLAY
// ==================================================
// Call displayStudents() once at the end of this file.
// This displays previously saved student records
// when the webpage is opened or refreshed.