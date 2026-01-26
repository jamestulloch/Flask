from flask import Flask
from db import Connection
from flask import Flask, render_template, request, session, redirect, url_for
import gc
from views import bp

app = Flask(__name__)
app.register_blueprint(bp)

MONGO_URI="mongodb://root:example@mongodb:27017/mydb?authSource=admin"

db = Connection('MONGO_URI')

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)



