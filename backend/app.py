from flask import Flask, jsonify
from flask_cors import CORS
import pandas as pd
import kagglehub
import os

app = Flask(__name__)
CORS(app)  # Enable CORS for Next.js frontend

# Load the dataset
path = kagglehub.dataset_download("furkanark/premier-league-2024-2025-data")
df = pd.read_csv(os.path.join(path, "Squad_PlayerStats__stats_standard.csv"))

@app.route('/api/players', methods=['GET'])
def get_players():
    # Convert DataFrame to JSON
    players = df.to_dict('records')
    return jsonify(players)

@app.route('/api/players/top-scorers', methods=['GET'])
def get_top_scorers():
    # Get top 10 goal scorers
    top_scorers = df.nlargest(10, 'Performance_Gls')[['Player', 'Squad', 'Performance_Gls', 'Performance_Ast']].to_dict('records')
    return jsonify(top_scorers)

@app.route('/api/stats', methods=['GET'])
def get_stats():
    stats = {
        'total_players': int(len(df)),
        'total_goals': int(df['Performance_Gls'].sum()),
        'total_assists': int(df['Performance_Ast'].sum()),
        'avg_age': float(round(df['Age'].mean(), 1))
    }
    return jsonify(stats)

if __name__ == '__main__':
    app.run(debug=True, port=5000)