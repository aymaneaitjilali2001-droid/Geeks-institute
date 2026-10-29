from flask import Blueprint
from controllers.agents_controllers import generate_answer_controller


chat_bp = Blueprint("chat", __name__)


@chat_bp.route("/", methods=["POST"])
def chat():
    return generate_answer_controller()
