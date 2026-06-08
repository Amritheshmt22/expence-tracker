from flask import Flask, render_template, request, jsonify
import json
import os

app = Flask(__name__)

FILE_NAME = "expenses.json"

# Create file if not exists
if not os.path.exists(FILE_NAME):
    with open(FILE_NAME, "w") as file:
        json.dump([], file)


@app.route('/')
def home():
    return render_template('index.html')


@app.route('/add_expense', methods=['POST'])
def add_expense():
    data = request.json

    with open(FILE_NAME, 'r') as file:
        expenses = json.load(file)

    expenses.append(data)

    with open(FILE_NAME, 'w') as file:
        json.dump(expenses, file, indent=4)

    return jsonify({"message": "Expense added successfully"})


@app.route('/get_expenses')
def get_expenses():
    with open(FILE_NAME, 'r') as file:
        expenses = json.load(file)

    return jsonify(expenses)


if __name__ == '__main__':
    app.run(debug=True)