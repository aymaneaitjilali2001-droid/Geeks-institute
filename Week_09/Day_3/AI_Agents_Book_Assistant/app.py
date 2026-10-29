from flask import Flask, render_template
from db.connect import connect_db
from routes.chat_routes import chat_bp


app = Flask(__name__, template_folder="views")

connect_db()


@app.route("/", methods=["GET"])
def index():
    return render_template("index.html")


app.register_blueprint(chat_bp, url_prefix="/chat")

if __name__ == "__main__":
    app.run(port=5000, debug=True)
