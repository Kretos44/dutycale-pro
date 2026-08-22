from flask import Flask, request, jsonify, send_from_directory

app = Flask(__name__)

# Your old Class - now in backend
class DutyCalculator:
    def __init__(self, fob, freight, insurance, duty_rate):
        self.fob = float(fob)
        self.freight = float(freight)
        self.insurance = float(insurance)
        self.duty_rate = float(duty_rate)

    def calculate(self):
        cif = self.fob + self.freight + self.insurance
        duty = cif * (self.duty_rate / 100)
        vat = (cif + duty) * 0.075
        levy = cif * 0.07
        total_dollar = cif + duty + vat + levy
        return {
            "cif": cif, "duty": duty, "vat": vat, 
            "levy": levy, "total_dollar": total_dollar
        }

# Route 1: When user visits homepage, show index.html
@app.route('/')
def home():
    return send_from_directory('.', 'index.html')

# Route 2: For CSS and JS files
@app.route('/<path:filename>')
def serve_files(filename):
    return send_from_directory('.', filename)

# Route 3: API - where JS sends data
@app.route('/calculate', methods=['POST'])
def calculate_api():
    data = request.json  # Get JSON from frontend
    print(f"Frontend sent: {data}") # You will see this in terminal
    
    calc = DutyCalculator(
        fob=data['fob'],
        freight=data['freight'],
        insurance=data['insurance'],
        duty_rate=data['duty_rate']
    )
    result = calc.calculate()
    return jsonify(result)  # Send back to frontend

import os
if __name__ == '__main__':
    port = int(os.environ.get("PORT", 5000))
    app.run(host='0.0.0.0', port=port)