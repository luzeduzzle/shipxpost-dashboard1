// src/components/AI/AIComponent.jsx
import React, { useState } from 'react';
import "../../styles/AIStyles.css";

const AIComponent = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      // Replace with actual API call to your AI service
      const mockResponse = await simulateAIResponse(query);
      setResponse(mockResponse);
    } catch (error) {
      setResponse('Error connecting to AI service');
    } finally {
      setIsLoading(false);
    }
  };

  const simulateAIResponse = async (query) => {
    // Mock AI response - replace with real API call
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(`AI analysis for "${query}": This is a simulated response showing how the AI would analyze your query about dashboard data.`);
      }, 1500);
    });
  };

  return (
    <div className="ai-container">
      <h3>Dashboard AI Assistant</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask about your dashboard data..."
          className="ai-input"
        />
        <button type="submit" disabled={isLoading} className="ai-button">
          {isLoading ? 'Analyzing...' : 'Ask AI'}
        </button>
      </form>
      
      {response && (
        <div className="ai-response">
          <h4>AI Insights:</h4>
          <p>{response}</p>
        </div>
      )}
    </div>
  );
};

export default AIComponent;