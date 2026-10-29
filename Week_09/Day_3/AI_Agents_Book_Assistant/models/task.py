from mongoengine import Document, StringField, DateTimeField, ReferenceField
from datetime import datetime


class Task(Document):
    title = StringField(required=True, max_length=200)
    description = StringField(max_length=500, required=False)
    status = StringField(required=True, choices=["pending", "in_progress", "completed"])
    created_at = DateTimeField(default=datetime.now)
    updated_at = DateTimeField(default=datetime.now)

    meta = {"collection": "tasks", "indexes": ["title"]}
