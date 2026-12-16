
from sqlConfig import get_Connection
import numpy as np
import matplotlib.pyplot as plt

conn = get_Connection()

rows = None

if conn:
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM sales_data")
    rows = cursor.fetchall()
    cursor.close()
    conn.close()

data = np.array([])

for row in rows:
    data = np.append(data, row[1:])

sales_data = data.reshape(-1, 2)

x_data = sales_data[:, 0]
y_data = sales_data[:, 1].astype(float)

plt.figure(figsize=(10, 6))
plt.grid(True)

plt.xlabel("Products")
plt.ylabel("Quantity")
plt.title("Sales Data Analysis")

# plt.plot(x_data, y_data, marker='o')
plt.bar(x_data, y_data)

plt.xticks(rotation=45)
plt.tight_layout()

plt.show()
