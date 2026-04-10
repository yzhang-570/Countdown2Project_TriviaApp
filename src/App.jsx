import { useState, useEffect } from 'react'
import './App.css'

import QuestionSet from './QuestionSet.jsx'

function App() {

  const [triviaData, setTriviaData] = useState([])

  const [questionToggle, setQuestionToggle] = useState(true); // toggle - updates, triggers fetch for new trivia question retrieval
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(true);

  const [helperMessage, setHelperMessage] = useState(''); // support message - click to try again if not loading...
1
  // Trigger -> retrieve new set of trivia questions through questionToggle
  const handleGenerateQuestionToggle = () => {

    // Prevents multiple retrievals at same time
    if(!isLoadingQuestions) {
      setIsLoadingQuestions(true);
      
      // Support message - shows if not loading after 6s
      const waitForHelperMessage = setTimeout(() => setHelperMessage('to try again if the questions aren\'t loading'), 6000);
      
      // Success
      setTimeout(() => {
        clearTimeout(waitForHelperMessage); // cancels timer
        setQuestionToggle(!questionToggle); // trigger fetch (change toggle state)
      }, 5000);
    }

  }

  // Get trivia data (questions + answers) on questionToggle change
  useEffect(() => {

    const fetchTriviaData = async () => {
      try {
        const response = await fetch(`https://opentdb.com/api.php?amount=3`);
        // console.log(response);
        const data = await response.json();
        // console.log(data.results);

        // Invalid results
        if (!data.results || !(data.results.length > 0)) {
          console.log("empty trivia data returned");
          fetchTriviaData();
          return;}

        setTriviaData(data.results);
        setIsLoadingQuestions(false);
        setHelperMessage('')
      }
      catch (error) {
        console.log('Error: ' + error);
      }
    }
    fetchTriviaData();

  }, [questionToggle])

  return (
    <>
      {/* Title */}
      <h1>Trivia Game</h1>

      {/* Generate New Questions button */}
      <button onClick={() => handleGenerateQuestionToggle()}>Generate New Questions</button>

      {/* if triviaData question set not empty, not currently retrieving new question set */}
      {triviaData && !isLoadingQuestions ? 
        (triviaData.map((set, index) => (
          <div key={index}>
            <QuestionSet set={set}/>
          </div>
        )))
        :
        (
          // Loading message
          <>
            <h2>Loading new questions... (this takes about 5 seconds)</h2>
            {helperMessage && (
              <>
                <p><span><button className="retry-link" onClick={() => handleGenerateQuestionToggle()}>Click me</button></span>{helperMessage}</p>
              </>
            )}
          </>
        )
      }
    </>
  )
}

export default App
