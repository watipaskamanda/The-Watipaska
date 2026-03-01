# Install dependencies as needed:
# pip install kagglehub pandas

import kagglehub
import pandas as pd
import os

# Download the dataset
path = kagglehub.dataset_download("furkanark/premier-league-2024-2025-data")

print("Path to dataset files:", path)
print("Files in dataset:")
for file in os.listdir(path):
    print(f"- {file}")

# Load and explore the main CSV files
csv_files = [f for f in os.listdir(path) if f.endswith('.csv')]

for csv_file in csv_files:
    file_path = os.path.join(path, csv_file)
    df = pd.read_csv(file_path)
    print(f"\n=== {csv_file} ===")
    print(f"Shape: {df.shape}")
    print(f"Columns: {list(df.columns)}")
    print("First 3 rows:")
    print(df.head(3))
    print("-" * 50)