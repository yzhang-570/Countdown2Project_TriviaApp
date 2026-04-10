import { Button } from '@mui/material'
import { decode } from 'he' //HTML entities

import { grey } from '@mui/material/colors';

import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';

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
  return (
    <>
      <h2>{formatText(set.question)}</h2>
      {randomIndexInsert(set.incorrect_answers, set.correct_answer).map(answer => (
        <div key={answer}>
          <Button variant="outlined" color="grey">{answer}<CheckIcon /><CloseIcon /></Button>
        </div>
      ))}
    </>
  )
}

export default QuestionSet;