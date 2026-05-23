from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)

CORS(app) 
@app.route("/")
def home():
    return "Server is running"

@app.route("/api", methods=["POST", "GET"])
def api():
    data = request.get_json()
    text = data.get("text", "")
    return jsonify(result="You entered: " + text)
 
if __name__ == "__main__":
    print("Starting Flask server...")
    app.run(debug=True)