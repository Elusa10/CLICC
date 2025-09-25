# app.py
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

prayers = []
serves = []

@app.route('/api/prayer', methods=['POST'])
def add_prayer():
    data = request.json
    prayers.append(data)
    return jsonify({'status': 'ok'}), 201

@app.route('/api/serve', methods=['POST'])
def add_serve():
    data = request.json
    serves.append(data)
    return jsonify({'status': 'ok'}), 201

if __name__ == '__main__':
    app.run(debug=True)
