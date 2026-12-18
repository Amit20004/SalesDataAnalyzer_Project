from sqlConfig import get_Connection
import numpy as np
from fastapi import FastAPI, HTTPException

def get_totalSales():

    conn = get_Connection()

    if not conn:
        raise HTTPException(status_code=500, detail="Database connection failed")

    try:
        cursor = conn.cursor()

        cursor.execute("SELECT * FROM sales_data")
        rows = cursor.fetchall()

        cursor.close()

        if not rows:
            return {
                "total_sales": 0,
                "avg_sales": 0,
                "top_product": None
            }

        sales_data = np.array([row[1:] for row in rows])

        x_data = sales_data[:, 0]
        y_data = sales_data[:, 1].astype(float)

        total_sales = np.sum(y_data)
        avg_sales = np.mean(y_data)
        highest_selling_product = x_data[np.argmax(y_data)]

        return {
            "total_sales": float(total_sales),
            "avg_sales": float(avg_sales),
            "top_product": str(highest_selling_product),
            "sales_data": sales_data
        }

    finally:
        conn.close()


