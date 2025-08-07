// src/components/AI/AIIntegration.jsx
import { useState, useEffect } from 'react';

const AIIntegration = ({ prompt, onChange, onSubmit, response }) => {
  const [isThinking, setIsThinking] = useState(false);
  const [history, setHistory] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    
    setIsThinking(true);
    await onSubmit();
    setIsThinking(false);
    
    setHistory(prev => [
      ...prev,
      { prompt, response, timestamp: new Date() }
    ]);
  };

  return (
    <div className="ai-integration-bar">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={prompt}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Ask AI for data insights..."
        />
        <button type="submit" disabled={isThinking}>
          {isThinking ? 'Analyzing...' : 'Ask AI'}
        </button>
      </form>

      {response && (
        <div className="ai-response">
          <h4>AI Analysis:</h4>
          <p>{response.answer}</p>
          {response.visualization && (
            <div className="ai-visualization">
              {/* Component to render AI-generated visualization */}
            </div>
          )}
        </div>
      )}

      {history.length > 0 && (
        <div className="ai-history">
          <h4>Previous Queries</h4>
          <ul>
            {history.map((item, index) => (
              <li key={index}>
                <strong>Q:</strong> {item.prompt}
                <br />
                <strong>A:</strong> {item.response?.answer || 'No response'}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default AIIntegration;