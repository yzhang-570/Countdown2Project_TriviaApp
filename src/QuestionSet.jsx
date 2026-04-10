import { useEffect, useState } from 'react'

import { Button } from '@mui/material'
import { decode } from 'he' //HTML entities

import { grey } from '@mui/material/colors';

import CheckIcon from '@mui/icons-material/Check'
import CloseIcon from '@mui/icons-material/Close'

// ----Helper Functions

// Returns decoded string
const formatText = (rawText) => {
  return decode(rawText);
}

// Returns array with new element inserted in random position
const randomIndexInsert = (array, newElement) => {
  return array.toSpliced(Math.random() * (array.length + 1), 0, newElement);
}

const QuestionSet = ({ set }) => {

  const [answerSet, setAnswerSet] = useState([]); // prevent changing question order

  const [attempted, setAttempted] = useState(false); // user has attempted this question set
  const [answeredCorrect, setAnsweredCorrect] = useState(false); // user chose the correct answer
  const [answerGuessed, setAnswerGuessed] = useState(''); // answer that user guessed

  useEffect(() => {
    setAnswerSet(randomIndexInsert(set.incorrect_answers, set.correct_answer));
  }, [])

  const checkAnswer = (set, answer) => {
    // prevent answer changes if already attempted
    if (!attempted) {
      setAttempted(true);
      setAnsweredCorrect(set.correct_answer === answer);
      setAnswerGuessed(answer);
    }
  }

  // Helper function: determine color for an answer option after attempt
  const getColor = (set, answer) => {
    if (attempted && set.correct_answer === answer) {
      return "success";
    }
    else if (attempted && !answeredCorrect && answer === answerGuessed) {
      return "error"
    }
    else {
      return "grey";
    }
  }

  console.log(set);

  return (
    <>
      <h2>{formatText(set.question)}</h2>
      {answerSet && answerSet.map(answer => (
        <div key={answer}>
          <Button
            onClick={() => checkAnswer(set, answer)}
            variant="contained"
            color={getColor(set, answer)}>
            
            {answer} {/* answer text */}
            {attempted && set.correct_answer === answer && <CheckIcon />} {/* checkmark */}
            {attempted && !answeredCorrect && answer === answerGuessed && <CloseIcon />} {/* X */}
          </Button>
        </div>
      ))}
    </>
  )
}

export default QuestionSet;