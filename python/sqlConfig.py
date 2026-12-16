import psycopg as pg
import os
from dotenv import load_dotenv

load_dotenv();


sqlConfig = {
    "dbname" : os.getenv("DB_NAME"),
    # "host":os.getenv("HOST"),
    "password": os.getenv("DB_PASSWORD"),
    "user": os.getenv("DB_USER"),
    "port": os.getenv("DB_PORT")

}



conn = None
cursor = None

def get_Connection():
    try:
        conn = pg.connect(**sqlConfig)
        print("Database connected successfully")
        return conn;
    except Exception as error:
        print("Some Error Occurred While Connecting DB", error)
        return None;


