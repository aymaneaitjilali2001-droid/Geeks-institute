from functools import wraps
from flask import request, jsonify


def auth_secure(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        password = request.headers.get("password")
        if password != "123456":
            return jsonify({"message": "Unauthorized"}), 401
        return func(*args, **kwargs)

    return wrapper
