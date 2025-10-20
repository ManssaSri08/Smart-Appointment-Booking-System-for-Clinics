# backend/app.py

from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from flask_mail import Mail, Message

# ----------------------------
# Flask app setup
# ----------------------------
app = Flask(__name__)
CORS(app)  # Allow React frontend to access backend

# ----------------------------
# SQLite database config
# ----------------------------
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///appointments.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)

# ----------------------------
# Email configuration
# ----------------------------
app.config['MAIL_SERVER'] = 'smtp.gmail.com'
app.config['MAIL_PORT'] = 587
app.config['MAIL_USE_TLS'] = True
app.config['MAIL_USERNAME'] = 'techgain10@gmail.com'     # Replace with your Gmail
app.config['MAIL_PASSWORD'] = '1234'        # Gmail app password
mail = Mail(app)

# ----------------------------
# Database model
# ----------------------------
class Appointment(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    doctor = db.Column(db.String(100))
    category = db.Column(db.String(50))
    city = db.Column(db.String(50))
    date = db.Column(db.String(20))
    time = db.Column(db.String(20))
    token = db.Column(db.Integer)

    def to_dict(self):
        return {
            "id": self.id,
            "doctor": self.doctor,
            "category": self.category,
            "city": self.city,
            "date": self.date,
            "time": self.time,
            "token": self.token
        }

# Initialize database
with app.app_context():
    db.create_all()

# ----------------------------
# API Routes
# ----------------------------

# Get all appointments for a doctor
@app.route("/appointments/<doctor>", methods=["GET"])
def get_appointments(doctor):
    appointments = Appointment.query.filter_by(doctor=doctor).all()
    return jsonify([a.to_dict() for a in appointments])

# Book a new appointment
@app.route("/appointments", methods=["POST"])
def book_appointment():
    data = request.get_json()
    doctor = data.get("doctor")
    category = data.get("category")
    city = data.get("city")
    date = data.get("date")
    time = data.get("time")
    email = data.get("email")  # Get user's email from frontend

    # Check if slot is already booked
    existing = Appointment.query.filter_by(doctor=doctor, date=date, time=time).first()
    if existing:
        return jsonify({"error": "Slot already booked"}), 400

    # Token = number of appointments +1
    token = Appointment.query.count() + 1
    appointment = Appointment(
        doctor=doctor,
        category=category,
        city=city,
        date=date,
        time=time,
        token=token
    )
    db.session.add(appointment)
    db.session.commit()  # appointment is saved

    # ----------------------------
    # Send email notification
    # ----------------------------
    try:
        msg = Message(
            subject="Appointment Confirmed",
            sender=app.config['MAIL_USERNAME'],
            recipients=[email]
        )
        msg.body = f"""
Your appointment is confirmed!

Doctor: {doctor}
Category: {category}
City: {city}
Date: {date}
Time: {time}
Token: {token}

Please arrive 10 minutes early.
"""
        mail.send(msg)
    except Exception as e:
        print("Email could not be sent:", e)

    return jsonify(appointment.to_dict()), 201

# Root route (optional)
@app.route("/", methods=["GET"])
def home():
    return jsonify({"message": "Backend is running!"})

# ----------------------------
# Run server
# ----------------------------
if __name__ == "__main__":
    app.run(debug=True)
