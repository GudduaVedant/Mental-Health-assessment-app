import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import './ToolQuestions.css';
import { useNavigate } from 'react-router-dom';

const ToolQuestions = () => {
  const { toolId } = useParams();
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [assessmentResult, setAssessmentResult] = useState(null);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await fetch(`http://localhost:3001/tools/${toolId}/questions`);

        if (!response.ok) {
          throw new Error(`Failed to fetch questions. Status: ${response.status}`);
        }

        const data = await response.json();
        setQuestions(data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setError('An error occurred while fetching questions.');
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [toolId]);

  const handleAnswerChange = (questionId, answer) => {
    setAnswers((prevAnswers) => {
      const updatedAnswers = { ...prevAnswers };
  
      // Find the index of the question with the given questionId
      const questionIndex = questions.findIndex((question) => question._id === questionId);
  
      if (questionIndex !== -1) {
        updatedAnswers[questionId] = answer; // Use the actual selected value
      }
  
      return updatedAnswers;
    });
  };

  const handleSubmit = async () => {
    try {
      const yourAuthToken = localStorage.getItem('authToken');

      // Transform answers from object to array
      const answersArray = questions.map((question) => {
        const selectedOption = answers[question._id] || 'not-at-all'; // Default to "not-at-all"
        switch (selectedOption) {
          case 'not-at-all':
            return 0;
          case 'nearly-every-day':
            return 3;
          case 'more-than-half-days':
            return 2;
          case 'several-days':
            return 1;
          default:
            return 0; // Default to "not-at-all" if the option is not recognized
        }
      });
      

      const response = await fetch(`http://localhost:3001/tools/${toolId}/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${yourAuthToken}`,
        },
        body: JSON.stringify(answersArray),
      });

      if (!response.ok) {
        throw new Error(`Failed to submit answers. Status: ${response.status}`);
      }

      const resultData = await response.json();
      setAssessmentResult(resultData); // Save the detailed assessment result

    } catch (error) {
      console.error(error);
      // Handle error, display a message, etc.
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="tool-questions-container">
      <h2>{toolId} Test</h2>
      {assessmentResult ? (

<div className="assessment-results">

<div className="container">
<div className="card" style={{ backgroundColor: assessmentResult.totalScore < 5 ? '#e6ffe6' : assessmentResult.totalScore > 5 ? '#ffe6e6' : '' }}>
    <h2 style={{ textAlign: 'center', fontWeight: 'bold' }}>Score</h2>
    <p className="result-text" style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '25px' }}>{assessmentResult.totalScore}</p>
  </div>
  {/* Conditional rendering of images based on total score */}
  {assessmentResult.totalScore < 5 && (
    <span>Happy</span>
  )}
  {assessmentResult.totalScore >= 5 && assessmentResult.totalScore <= 14 && (
    <span>Simple Sad</span>
  )}
  {assessmentResult.totalScore > 14 && (
    <span>Very Unhappy</span>
  )}
  <div className="card" style={{ backgroundColor: assessmentResult.totalScore < 5 ? '#e6ffe6' : assessmentResult.totalScore > 5 ? '#ffe6e6' : '' }}>
    <h2 style={{ textAlign: 'center', fontWeight: 'bold' }}>Result</h2>
    <p className="result-text" style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '25px' }}>{assessmentResult.result} {toolId}</p>
  </div>
</div>

<h4 style={{ textAlign: 'center', fontWeight: 'bold', marginTop:'100px' }} >Please Refer below content for support</h4>


{toolId==="depression" && (

<div className="ContentFormDisease" style={{ display: 'flex', justifyContent: 'space-around', marginTop:'50px' }}>
<a href="https://youtu.be/Bk0lzv8hEU8?si=3Y-KbQc2SbIPZhvE" target="_blank" rel="noopener noreferrer" className="vid1">
  <img src="https://img.youtube.com/vi/Bk0lzv8hEU8/maxresdefault.jpg" alt="Happy" style={{ width: '200px', height: '120px', margin: '0 auto' }} />
</a>
<a href="https://youtu.be/eAK14VoY7C0?si=a5LjKThy2gMdlmIa" target="_blank" rel="noopener noreferrer" className="vid1">
  <img src="https://img.youtube.com/vi/eAK14VoY7C0/sddefault.jpg" alt="Happy" style={{ width: '200px', height: '120px', margin: '0 auto' }} />
</a>
<a href="https://youtu.be/UoREhnV8YME?si=u09o1zNDtQs1Koe4" target="_blank" rel="noopener noreferrer" className="vid1">
  <img src="https://img.youtube.com/vi/UoREhnV8YME/maxresdefault.jpg" alt="Happy" style={{ width: '200px', height: '120px', margin: '0 auto' }} />
</a>
</div>
)}

{toolId === "anxiety" && (
  <div className="ContentFormDisease" style={{ display: 'flex', justifyContent: 'space-around', marginTop: '50px' }}>
    <a href="https://youtu.be/wptx2v9mpf8?si=PtA-zczoaEynS0Io" target="_blank" rel="noopener noreferrer" className="vid1">
      <img src="https://img.youtube.com/vi/wptx2v9mpf8/maxresdefault.jpg" alt="Happy" style={{ width: '200px', height: '120px', margin: '0 auto' }} />
    </a>
    <a href="https://youtu.be/1XCObQjSHIs?si=Yleu6rjQr6li_jJi" target="_blank" rel="noopener noreferrer" className="vid1">
      <img src="https://img.youtube.com/vi/1XCObQjSHIs/maxresdefault.jpg" alt="Happy" style={{ width: '200px', height: '120px', margin: '0 auto' }} />
    </a>
    <a href="https://youtu.be/0jApmZQejOc?si=ndNxTEQHZmjT30Sv" target="_blank" rel="noopener noreferrer" className="vid1">
      <img src="https://img.youtube.com/vi/0jApmZQejOc/maxresdefault.jpg" alt="Happy" style={{ width: '200px', height: '120px', margin: '0 auto' }} />
    </a>
  </div>
)}


{toolId==="Eating disorder" && (

<div className="ContentFormDisease" style={{ display: 'flex', justifyContent: 'space-around', marginTop:'50px' }}>
<a href="https://youtu.be/P12l9kmuTSY?si=qIcW-X6d2-8dtXxt" target="_blank" rel="noopener noreferrer" className="vid1">
  <img src="https://img.youtube.com/vi/P12l9kmuTSY/maxresdefault.jpg" alt="Happy" style={{ width: '200px', height: '120px', margin: '0 auto' }} />
</a>
<a href="https://youtu.be/r6CTseon-N4?si=NnGpR6idSMVkwfY9" target="_blank" rel="noopener noreferrer" className="vid1">
  <img src="https://img.youtube.com/vi/r6CTseon-N4/maxresdefault.jpg" alt="Happy" style={{ width: '200px', height: '120px', margin: '0 auto' }} />
</a>
<a href="https://youtu.be/lQpPzsdm8R8?si=S9VLOwqUiQWq6EVq" target="_blank" rel="noopener noreferrer" className="vid1">
  <img src="https://img.youtube.com/vi/lQpPzsdm8R8/maxresdefault.jpg" alt="Happy" style={{ width: '200px', height: '120px', margin: '0 auto' }} />
</a>
</div>


)}




<div className="ContactDoctor" style={{marginTop:"50px"}}>
      <h4 style={{ textAlign: 'center', marginBottom: '20px' }}>Doctor Contact Details</h4>
      <div className="doctor-info">
        <span>Health Doctor</span>
        <div className="details">
          <p style={{ fontSize: '18px', marginBottom: '10px' }}><strong>Name:</strong> Dr. John Doe</p>
          <p style={{ fontSize: '18px', marginBottom: '10px' }}><strong>Specialty:</strong> General Medicine</p>
          <p style={{ fontSize: '18px', marginBottom: '10px' }}><strong>Contact:</strong> 123-456-7890</p>
          <p style={{ fontSize: '18px', marginBottom: '10px' }}><strong>Email:</strong> drjohndoe@example.com</p>
          <p style={{ fontSize: '18px', marginBottom: '10px' }}><strong>Address:</strong> 123 Main Street, City, Country</p>
        </div>
      </div>
    </div>






</div>








      ) : (
        <ul>
          {questions.map((question) => (
            <li key={question._id}>
              <strong>{question.text}</strong>
              <div className="options">
                <div>
                  <label>
                    <input
                      type="radio"
                      name={question._id}
                      value="not-at-all"
                      onChange={() => handleAnswerChange(question._id, 'not-at-all')}
                    />
                    NOT AT ALL
                  </label>
                </div>
                <div>
                  <label>
                    <input
                      type="radio"
                      name={question._id}
                      value="several-days"
                      onChange={() => handleAnswerChange(question._id, 'several-days')}
                    />
                    SEVERAL DAYS
                  </label>
                </div>
                <div>
                  <label>
                    <input
                      type="radio"
                      name={question._id}
                      value="more-than-half-days"
                      onChange={() => handleAnswerChange(question._id, 'more-than-half-days')}
                    />
                    MORE THAN HALF THE DAYS
                  </label>
                </div>
                <div>
                  <label>
                    <input
                      type="radio"
                      name={question._id}
                      value="nearly-every-day"
                      onChange={() => handleAnswerChange(question._id, 'nearly-every-day')}
                    />
                    NEARLY EVERY DAY
                  </label>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
      {!assessmentResult && <button onClick={handleSubmit}>Submit</button>}
    </div>
  );
};

export default ToolQuestions;
