const questions = [
    {
        category: "HTML",
        question: "Need to make a word clickable and open another page. Which tag helps?",
        answers: [
            { text: "<link>", correct: false },
            { text: "<a>", correct: true },
            { text: "<href>", correct: false },
            { text: "<click>", correct: false }
        ]
    },
    {
        category: "HTML",
        question: "What does the alt attribute do for an image?",
        answers: [
            { text: "Adds a border", correct: false },
            { text: "Changes its size", correct: false },
            { text: "Provides alternative text", correct: true },
            { text: "Opens the image in a new tab", correct: false }
        ]
    },
    {
        category: "HTML",
        question: "Which declaration tells the browser that the document uses HTML5?",
        answers: [
            { text: "<!DOCTYPE html>", correct: true },
            { text: "<!DOCTYPE html5>", correct: false },
            { text: "<html5>", correct: false },
            { text: "<doctype>", correct: false }
        ]
    },
    {
        category: "HTML",
        question: "You need a numbered list of three items. Which element should you use?",
        answers: [
            { text: "<ul>", correct: false },
            { text: "<li>", correct: false },
            { text: "<ol>", correct: true },
            { text: "<list>", correct: false }
        ]
    },
    {
        category: "HTML",
        question: "In an image tag, which attribute contains the image file path?",
        answers: [
            { text: "href", correct: false },
            { text: "src", correct: true },
            { text: "alt", correct: false },
            { text: "target", correct: false }
        ]
    },
    {
        category: "HTML",
        question: "What is the largest standard HTML heading?",
        answers: [
            { text: "<h6>", correct: false },
            { text: "<head>", correct: false },
            { text: "<heading>", correct: false },
            { text: "<h1>", correct: true }
        ]
    },
    {
        category: "HTML",
        question: "Which semantic tag is commonly used for website navigation links?",
        answers: [
            { text: "<nav>", correct: true },
            { text: "<aside>", correct: false },
            { text: "<footer>", correct: false },
            { text: "<strong>", correct: false }
        ]
    },
    {
        category: "HTML",
        question: "How can a link be configured to open in a new tab?",
        answers: [
            { text: 'target="_self"', correct: false },
            { text: 'open="new"', correct: false },
            { text: 'target="_blank"', correct: true },
            { text: 'tab="new"', correct: false }
        ]
    },
    {
        category: "HTML",
        question: "Which HTML element inserts a line break?",
        answers: [
            { text: "<break>", correct: false },
            { text: "<br>", correct: true },
            { text: "<lb>", correct: false },
            { text: "<newline>", correct: false }
        ]
    },
    {
        category: "HTML",
        question: "Inside a form, what type creates a basic text input?",
        answers: [
            { text: 'type="paragraph"', correct: false },
            { text: 'type="word"', correct: false },
            { text: 'type="text"', correct: true },
            { text: 'type="write"', correct: false }
        ]
    },

    {
        category: "CSS",
        question: "Which property changes the size of text?",
        answers: [
            { text: "font-size", correct: true },
            { text: "text-style", correct: false },
            { text: "font-weight", correct: false },
            { text: "text-height", correct: false }
        ]
    },
    {
        category: "CSS",
        question: "You want a blue background. Which property should you change?",
        answers: [
            { text: "text-color", correct: false },
            { text: "background-color", correct: true },
            { text: "font-color", correct: false },
            { text: "border-style", correct: false }
        ]
    },
    {
        category: "CSS",
        question: "How do you select every element with the class name card?",
        answers: [
            { text: "#card", correct: false },
            { text: "card", correct: false },
            { text: ".card", correct: true },
            { text: "*card", correct: false }
        ]
    },
    {
        category: "CSS",
        question: "In CSS, what does #header select?",
        answers: [
            { text: "An element with class header", correct: false },
            { text: "An element with id header", correct: true },
            { text: "Every heading element", correct: false },
            { text: "An element named header-tag", correct: false }
        ]
    },
    {
        category: "CSS",
        question: "What is the main purpose of Flexbox?",
        answers: [
            { text: "To store website data", correct: false },
            { text: "To write JavaScript functions", correct: false },
            { text: "To arrange items in a layout", correct: true },
            { text: "To connect to a database", correct: false }
        ]
    },
    {
        category: "CSS",
        question: "Which property adds space outside an element's border?",
        answers: [
            { text: "padding", correct: false },
            { text: "margin", correct: true },
            { text: "outline", correct: false },
            { text: "content", correct: false }
        ]
    },
    {
        category: "CSS",
        question: "You want more space between text and its container's border. Use:",
        answers: [
            { text: "margin", correct: false },
            { text: "gap", correct: false },
            { text: "padding", correct: true },
            { text: "position", correct: false }
        ]
    },
    {
        category: "CSS",
        question: "Which property rounds the corners of a card?",
        answers: [
            { text: "border-radius", correct: true },
            { text: "corner-style", correct: false },
            { text: "border-round", correct: false },
            { text: "radius-border", correct: false }
        ]
    },
    {
        category: "CSS",
        question: "How is a comment written in CSS?",
        answers: [
            { text: "// comment", correct: false },
            { text: "<!-- comment -->", correct: false },
            { text: "/* comment */", correct: true },
            { text: "** comment **", correct: false }
        ]
    },
    {
        category: "CSS",
        question: "Which CSS feature applies styles only when a screen meets certain conditions?",
        answers: [
            { text: "@screen", correct: false },
            { text: "@media", correct: true },
            { text: "@responsive", correct: false },
            { text: "@device", correct: false }
        ]
    },

    {
        category: "JavaScript",
        question: "Which keyword declares a variable whose value should not be reassigned?",
        answers: [
            { text: "let", correct: false },
            { text: "var", correct: false },
            { text: "const", correct: true },
            { text: "fixed", correct: false }
        ]
    },
    {
        category: "JavaScript",
        question: "What does 5 + '2' return in JavaScript?",
        answers: [
            { text: "7", correct: false },
            { text: '"52"', correct: true },
            { text: "52 as a number", correct: false },
            { text: "An error", correct: false }
        ]
    },
    {
        category: "JavaScript",
        question: "How do you select an element with the id demo?",
        answers: [
            { text: 'document.getElement("demo")', correct: false },
            { text: 'document.getElementById("demo")', correct: true },
            { text: 'document.select("demo")', correct: false },
            { text: 'document.id("demo")', correct: false }
        ]
    },
    {
        category: "JavaScript",
        question: "Which HTML element is used to include JavaScript in a page?",
        answers: [
            { text: "<js>", correct: false },
            { text: "<javascript>", correct: false },
            { text: "<script>", correct: true },
            { text: "<code>", correct: false }
        ]
    },
    {
        category: "JavaScript",
        question: "Need to show a quick browser alert. Which function can do that?",
        answers: [
            { text: "alert()", correct: true },
            { text: "message()", correct: false },
            { text: "notifyBox()", correct: false },
            { text: "printAlert()", correct: false }
        ]
    },
    {
        category: "JavaScript",
        question: "What is the first index of an array?",
        answers: [
            { text: "1", correct: false },
            { text: "-1", correct: false },
            { text: "0", correct: true },
            { text: "It depends on the array length", correct: false }
        ]
    },
    {
        category: "JavaScript",
        question: "Which operator checks both value and data type?",
        answers: [
            { text: "=", correct: false },
            { text: "==", correct: false },
            { text: "===", correct: true },
            { text: "!=", correct: false }
        ]
    },
    {
        category: "JavaScript",
        question: "A variable's value needs to change later. Which declaration is suitable?",
        answers: [
            { text: "const", correct: false },
            { text: "let", correct: true },
            { text: "fixed", correct: false },
            { text: "static", correct: false }
        ]
    },
    {
        category: "JavaScript",
        question: "How can you run a function when a button is clicked?",
        answers: [
            { text: "addEventListener('click', ...)", correct: true },
            { text: "addStyle('click', ...)", correct: false },
            { text: "runOnCSS('click', ...)", correct: false },
            { text: "createClick()", correct: false }
        ]
    },
    {
        category: "JavaScript",
        question: "What does localStorage help a website do?",
        answers: [
            { text: "Change the monitor brightness", correct: false },
            { text: "Save data in the browser", correct: true },
            { text: "Create HTML tags automatically", correct: false },
            { text: "Run SQL queries on a server", correct: false }
        ]
    },

    {
        category: "C",
        question: "Which symbol normally ends a C statement?",
        answers: [
            { text: ".", correct: false },
            { text: ";", correct: true },
            { text: ":", correct: false },
            { text: ",", correct: false }
        ]
    },
    {
        category: "C",
        question: "Need to store one character such as 'A'. Which data type fits?",
        answers: [
            { text: "int", correct: false },
            { text: "float", correct: false },
            { text: "char", correct: true },
            { text: "double", correct: false }
        ]
    },
    {
        category: "C",
        question: "Which function prints formatted output in C?",
        answers: [
            { text: "input()", correct: false },
            { text: "printf()", correct: true },
            { text: "echo()", correct: false },
            { text: "display()", correct: false }
        ]
    },
    {
        category: "C",
        question: "Which header file is needed for printf()?",
        answers: [
            { text: "math.h", correct: false },
            { text: "string.h", correct: false },
            { text: "stdio.h", correct: true },
            { text: "stdlib.hpp", correct: false }
        ]
    },
    {
        category: "C",
        question: "What does the & operator do when used before a variable in an expression?",
        answers: [
            { text: "Returns its address", correct: true },
            { text: "Deletes the variable", correct: false },
            { text: "Multiplies its value", correct: false },
            { text: "Converts it to a string", correct: false }
        ]
    },
    {
        category: "C",
        question: "Which format specifier is commonly used to print an int?",
        answers: [
            { text: "%c", correct: false },
            { text: "%f", correct: false },
            { text: "%s", correct: false },
            { text: "%d", correct: true }
        ]
    },
    {
        category: "C",
        question: "Where does execution of a typical C program begin?",
        answers: [
            { text: "start()", correct: false },
            { text: "main()", correct: true },
            { text: "run()", correct: false },
            { text: "program()", correct: false }
        ]
    },
    {
        category: "C",
        question: "Which function is commonly used to read formatted input?",
        answers: [
            { text: "printf()", correct: false },
            { text: "puts()", correct: false },
            { text: "scanf()", correct: true },
            { text: "write()", correct: false }
        ]
    },
    {
        category: "C",
        question: "What does the == operator check?",
        answers: [
            { text: "Assignment", correct: false },
            { text: "Equality", correct: true },
            { text: "Memory allocation", correct: false },
            { text: "Address of a variable", correct: false }
        ]
    },
    {
        category: "C",
        question: "In a normal C array, what is the index of its first element?",
        answers: [
            { text: "0", correct: true },
            { text: "1", correct: false },
            { text: "-1", correct: false },
            { text: "It starts from the array size", correct: false }
        ]
    },

    {
        category: "Python",
        question: "What file extension is normally used for Python source code?",
        answers: [
            { text: ".java", correct: false },
            { text: ".py", correct: true },
            { text: ".cpp", correct: false },
            { text: ".html", correct: false }
        ]
    },
    {
        category: "Python",
        question: "How do you assign 20 to a variable named age?",
        answers: [
            { text: "int age = 20", correct: false },
            { text: "age := 20", correct: false },
            { text: "age = 20", correct: true },
            { text: "var age = 20", correct: false }
        ]
    },
    {
        category: "Python",
        question: "What will print(2 + 3) display?",
        answers: [
            { text: "23", correct: false },
            { text: "5", correct: true },
            { text: "2 + 3", correct: false },
            { text: "6", correct: false }
        ]
    },
    {
        category: "Python",
        question: "You need an ordered collection whose items can be changed. Use a:",
        answers: [
            { text: "Tuple", correct: false },
            { text: "Set", correct: false },
            { text: "List", correct: true },
            { text: "String", correct: false }
        ]
    },
    {
        category: "Python",
        question: "Why does indentation matter in Python?",
        answers: [
            { text: "It defines code blocks", correct: true },
            { text: "It automatically creates variables", correct: false },
            { text: "It changes every number to a string", correct: false },
            { text: "It replaces parentheses", correct: false }
        ]
    },
    {
        category: "Python",
        question: "What is len('quiz')?",
        answers: [
            { text: "3", correct: false },
            { text: "4", correct: true },
            { text: "5", correct: false },
            { text: "An error", correct: false }
        ]
    },
    {
        category: "Python",
        question: "Which operator checks whether two values are equal?",
        answers: [
            { text: "=", correct: false },
            { text: "==", correct: true },
            { text: ":=", correct: false },
            { text: "===", correct: false }
        ]
    },
    {
        category: "Python",
        question: "Which keyword is used to define a function?",
        answers: [
            { text: "function", correct: false },
            { text: "define", correct: false },
            { text: "def", correct: true },
            { text: "fun", correct: false }
        ]
    },
    {
        category: "Python",
        question: "What type of value does input() normally return?",
        answers: [
            { text: "String", correct: true },
            { text: "Integer in every case", correct: false },
            { text: "Boolean in every case", correct: false },
            { text: "List", correct: false }
        ]
    },
    {
        category: "Python",
        question: "Which collection type cannot be changed after creation?",
        answers: [
            { text: "List", correct: false },
            { text: "Dictionary", correct: false },
            { text: "Tuple", correct: true },
            { text: "Set", correct: false }
        ]
    },

    {
        category: "DBMS",
        question: "What is the main job of a primary key?",
        answers: [
            { text: "Allow duplicate IDs", correct: false },
            { text: "Uniquely identify a record", correct: true },
            { text: "Store images", correct: false },
            { text: "Delete a table", correct: false }
        ]
    },
    {
        category: "DBMS",
        question: "SQL stands for what?",
        answers: [
            { text: "Structured Query Language", correct: true },
            { text: "Simple Question List", correct: false },
            { text: "System Query Logic", correct: false },
            { text: "Standard Queue Language", correct: false }
        ]
    },
    {
        category: "DBMS",
        question: "Which SQL command retrieves records from a table?",
        answers: [
            { text: "INSERT", correct: false },
            { text: "UPDATE", correct: false },
            { text: "SELECT", correct: true },
            { text: "DELETE", correct: false }
        ]
    },
    {
        category: "DBMS",
        question: "A foreign key is mainly used to do what?",
        answers: [
            { text: "Connect related tables", correct: true },
            { text: "Rename every column", correct: false },
            { text: "Sort a file on disk", correct: false },
            { text: "Delete the database", correct: false }
        ]
    },
    {
        category: "DBMS",
        question: "Why is database normalization useful?",
        answers: [
            { text: "To increase duplicate data", correct: false },
            { text: "To reduce unnecessary duplication", correct: true },
            { text: "To remove all relationships", correct: false },
            { text: "To prevent data retrieval", correct: false }
        ]
    },
    {
        category: "DBMS",
        question: "You want to add a new record to a table. Which command fits?",
        answers: [
            { text: "SELECT", correct: false },
            { text: "INSERT", correct: true },
            { text: "DROP", correct: false },
            { text: "ORDER BY", correct: false }
        ]
    },
    {
        category: "DBMS",
        question: "Which SQL clause filters records using a condition?",
        answers: [
            { text: "GROUP BY", correct: false },
            { text: "ORDER BY", correct: false },
            { text: "WHERE", correct: true },
            { text: "JOIN", correct: false }
        ]
    },
    {
        category: "DBMS",
        question: "Which SQL function counts rows?",
        answers: [
            { text: "SUM()", correct: false },
            { text: "COUNT()", correct: true },
            { text: "TOTALROW()", correct: false },
            { text: "NUMBER()", correct: false }
        ]
    },
    {
        category: "DBMS",
        question: "What does COMMIT do in a database transaction?",
        answers: [
            { text: "Saves the transaction's changes", correct: true },
            { text: "Always deletes the table", correct: false },
            { text: "Creates a new database", correct: false },
            { text: "Rolls back all changes", correct: false }
        ]
    },
    {
        category: "DBMS",
        question: "What does NULL generally represent in a database?",
        answers: [
            { text: "The number zero in every case", correct: false },
            { text: "An empty string in every case", correct: false },
            { text: "A missing or unknown value", correct: true },
            { text: "A duplicate primary key", correct: false }
        ]
    },

    {
        category: "DSA",
        question: "What is the time complexity of binary search on a sorted array?",
        answers: [
            { text: "O(n)", correct: false },
            { text: "O(log n)", correct: true },
            { text: "O(n²)", correct: false },
            { text: "O(n log n)", correct: false }
        ]
    },
    {
        category: "DSA",
        question: "A stack follows which rule?",
        answers: [
            { text: "First In, First Out", correct: false },
            { text: "Last In, First Out", correct: true },
            { text: "Random In, Random Out", correct: false },
            { text: "Smallest In, First Out", correct: false }
        ]
    },
    {
        category: "DSA",
        question: "Which data structure normally follows FIFO?",
        answers: [
            { text: "Stack", correct: false },
            { text: "Queue", correct: true },
            { text: "Tree", correct: false },
            { text: "Graph", correct: false }
        ]
    },
    {
        category: "DSA",
        question: "When removing an item from a standard queue, which end is used?",
        answers: [
            { text: "Rear", correct: false },
            { text: "Front", correct: true },
            { text: "Middle", correct: false },
            { text: "Any random position", correct: false }
        ]
    },
    {
        category: "DSA",
        question: "Why does a balanced binary search tree help?",
        answers: [
            { text: "It avoids all comparisons", correct: false },
            { text: "It can make searching more efficient", correct: true },
            { text: "It stores only strings", correct: false },
            { text: "It removes the need for memory", correct: false }
        ]
    },
    {
        category: "DSA",
        question: "Which sorting algorithm repeatedly selects the smallest remaining item?",
        answers: [
            { text: "Merge Sort", correct: false },
            { text: "Quick Sort", correct: false },
            { text: "Selection Sort", correct: true },
            { text: "Heap Sort", correct: false }
        ]
    },
    {
        category: "DSA",
        question: "What does a node in a linked list usually contain?",
        answers: [
            { text: "Data and a link to another node", correct: true },
            { text: "Only a browser address", correct: false },
            { text: "Only a sorting algorithm", correct: false },
            { text: "A complete operating system", correct: false }
        ]
    },
    {
        category: "DSA",
        question: "Breadth-First Search commonly uses which data structure?",
        answers: [
            { text: "Stack", correct: false },
            { text: "Queue", correct: true },
            { text: "Heap only", correct: false },
            { text: "Hash function", correct: false }
        ]
    },
    {
        category: "DSA",
        question: "For a typical hash table, what is the average lookup time?",
        answers: [
            { text: "O(n²)", correct: false },
            { text: "O(n)", correct: false },
            { text: "O(1)", correct: true },
            { text: "O(log n) in every case", correct: false }
        ]
    },
    {
        category: "DSA",
        question: "Why does a recursive function need a base case?",
        answers: [
            { text: "To stop recursion when the condition is met", correct: true },
            { text: "To automatically sort an array", correct: false },
            { text: "To create a database table", correct: false },
            { text: "To remove all function calls", correct: false }
        ]
    }
];

module.exports = questions;