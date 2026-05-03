import React, { useState } from 'react';

const SubmitWork = () => {
  const [formData, setFormData] = useState({
    taskName: '',
    hoursSpent: '',
    description: '',
    date: new Date().toISOString().split('T')[0]
  });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const token = localStorage.getItem('token');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.taskName.trim()) {
      setMessage({ type: 'error', text: 'Please enter task name' });
      return;
    }
    
    if (!formData.hoursSpent || parseFloat(formData.hoursSpent) <= 0) {
      setMessage({ type: 'error', text: 'Please enter valid hours' });
      return;
    }

    if (!formData.description.trim()) {
      setMessage({ type: 'error', text: 'Please enter work description' });
      return;
    }

    try {
      setSubmitting(true);
      setMessage({ type: '', text: '' });

      // API call (replace with your actual endpoint)
      const response = await fetch('http://localhost:5000/api/employee/submit-work', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          taskName: formData.taskName,
          hoursSpent: parseFloat(formData.hoursSpent),
          description: formData.description,
          date: formData.date
        })
      });

      const result = await response.json();

      if (result.success) {
        setMessage({ type: 'success', text: '✅ Work submitted successfully!' });
        // Reset form
        setFormData({
          taskName: '',
          hoursSpent: '',
          description: '',
          date: new Date().toISOString().split('T')[0]
        });
      } else {
        setMessage({ type: 'error', text: '❌ ' + (result.message || 'Failed to submit work') });
      }

    } catch (error) {
      console.error('Submit work error:', error);
      setMessage({ type: 'error', text: '❌ Error submitting work. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div style={{
      padding: '24px',
      backgroundColor: '#f5f5f5',
      minHeight: '100vh',
      fontFamily: 'Arial, sans-serif'
    }}>
      {/* Header */}
      <div style={{
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '8px',
        marginBottom: '24px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ margin: 0, fontSize: '28px', color: '#333' }}>
          📝 Submit Work
        </h1>
        <p style={{ margin: '8px 0 0 0', color: '#666' }}>
          Submit your completed work and hours spent
        </p>
      </div>

      {/* Submit Work Form */}
      <div style={{
        backgroundColor: 'white',
        padding: '24px',
        borderRadius: '8px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        maxWidth: '600px'
      }}>
        <form onSubmit={handleSubmit}>
          {/* Message Display */}
          {message.text && (
            <div style={{
              padding: '12px 16px',
              borderRadius: '6px',
              marginBottom: '20px',
              backgroundColor: message.type === 'success' ? '#d1fae5' : '#fee2e2',
              border: `1px solid ${message.type === 'success' ? '#86efac' : '#fca5a5'}`,
              color: message.type === 'success' ? '#065f46' : '#dc2626',
              fontSize: '14px'
            }}>
              {message.text}
            </div>
          )}

          {/* Task Name Input */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              fontWeight: 'bold',
              color: '#333',
              fontSize: '14px'
            }}>
              Task Name *
            </label>
            <input
              type="text"
              name="taskName"
              value={formData.taskName}
              onChange={handleChange}
              placeholder="Enter task name (e.g., Complete UI Design)"
              required
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '14px',
                fontFamily: 'Arial, sans-serif',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {/* Date Input */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              fontWeight: 'bold',
              color: '#333',
              fontSize: '14px'
            }}>
              Work Date *
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '14px',
                fontFamily: 'Arial, sans-serif',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {/* Hours Spent Input */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              fontWeight: 'bold',
              color: '#333',
              fontSize: '14px'
            }}>
              Hours Spent *
            </label>
            <input
              type="number"
              name="hoursSpent"
              value={formData.hoursSpent}
              onChange={handleChange}
              placeholder="e.g., 8.5"
              min="0.5"
              max="24"
              step="0.5"
              required
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '14px',
                fontFamily: 'Arial, sans-serif',
                boxSizing: 'border-box'
              }}
            />
            <p style={{
              margin: '6px 0 0 0',
              fontSize: '12px',
              color: '#666'
            }}>
              Enter hours in decimals (e.g., 1.5 for 1 hour 30 minutes)
            </p>
          </div>

          {/* Description Textarea */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              fontWeight: 'bold',
              color: '#333',
              fontSize: '14px'
            }}>
              Work Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe what you worked on..."
              rows={6}
              required
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '14px',
                fontFamily: 'Arial, sans-serif',
                resize: 'vertical',
                boxSizing: 'border-box'
              }}
            />
            <p style={{
              margin: '6px 0 0 0',
              fontSize: '12px',
              color: '#666'
            }}>
              Provide detailed information about the work completed
            </p>
          </div>

          {/* Submit Button */}
          <div style={{
            display: 'flex',
            gap: '12px'
          }}>
            <button
              type="submit"
              disabled={submitting}
              style={{
                padding: '12px 24px',
                backgroundColor: submitting ? '#9ca3af' : '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: submitting ? 'not-allowed' : 'pointer',
                fontWeight: 'bold',
                fontSize: '14px',
                flex: 1
              }}
            >
              {submitting ? '⏳ Submitting...' : '✅ Submit Work'}
            </button>
            <button
              type="button"
              onClick={() => {
                setFormData({
                  taskName: '',
                  hoursSpent: '',
                  description: '',
                  date: new Date().toISOString().split('T')[0]
                });
                setMessage({ type: '', text: '' });
              }}
              style={{
                padding: '12px 24px',
                backgroundColor: '#6b7280',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '14px'
              }}
            >
              🔄 Reset
            </button>
          </div>
        </form>
      </div>

      {/* Recent Submissions */}
      <div style={{
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '8px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        marginTop: '24px'
      }}>
        <h2 style={{ margin: '0 0 16px 0', fontSize: '20px', color: '#333' }}>
          📋 Recent Submissions
        </h2>
        <div style={{
          padding: '40px',
          textAlign: 'center',
          color: '#999',
          fontSize: '14px'
        }}>
          Your recent work submissions will appear here
        </div>
      </div>
    </div>
  );
};

export default SubmitWork;