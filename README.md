# Expense Tracker

A simple and beginner-friendly Expense Tracker web application built using **HTML, CSS, JavaScript, and Python Flask**.

This project helps users track their daily expenses, calculate the total spending, and maintain expense records in a JSON file.

---

# Features

* Add new expenses
* View expense history
* Automatically calculate total expenses
* Modern and responsive UI
* Store data using JSON
* Beginner-friendly project structure

---

# 🛠️ Technologies Used

| Technology   | Purpose        |
| ------------ | -------------- |
| HTML         | Structure      |
| CSS          | Styling        |
| JavaScript   | Frontend Logic |
| Python Flask | Backend        |
| JSON         | Data Storage   |



## 1. Clone the Repository

```bash
git clone https://github.com/Amritheshmt22/expence-tracker.git
```

---

## 2. Navigate to Project Folder

```bash
cd expense-tracker
```

---

## 3. Install Flask

```bash
pip install flask
```

---

## 4. Run the Application

```bash
python app.py
```

---

## 5. Open in Browser

```plaintext
http://127.0.0.1:5000
```

---

# Project Preview

## Home Page

* Expense input section
* Total expense display
* Expense history list

---

# How It Works

1. User enters:

   * Expense title
   * Expense amount

2. JavaScript sends data to Flask backend.

3. Flask stores the expense in `expenses.json`.

4. Expense history and total amount are displayed dynamically.

---

# Sample Expense Data

```json
[
    {
        "title": "Food",
        "amount": "250"
    },
    {
        "title": "Travel",
        "amount": "500"
    }
]
```

---

# Future Enhancements

* Edit expenses
* Delete expenses
* Monthly reports
* Expense charts
* User authentication
* MySQL database integration

---

# Learning Outcomes

By building this project, you can learn:

* Flask basics
* REST API handling
* Frontend and backend integration
* JSON data handling
* DOM manipulation using JavaScript
* Responsive UI design

---

# Author

Developed by **MT**

---

# License

This project is open-source and free to use for learning purposes.
