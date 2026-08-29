import { useState } from 'react'

const Statistics = (props) => {
  return (
    <div>
      <h1>statistics</h1>
      <table>
        <tbody>
          <StatisticsLine text="good" value={props.Good} />
          <StatisticsLine text="neutral" value={props.Neutral} />
          <StatisticsLine text="bad" value={props.Bad} />
          <StatisticsLine text="all" value={props.Good + props.Neutral + props.Bad} />
          <StatisticsLine text="average" value={(props.Good - props.Bad) / (props.Good + props.Neutral + props.Bad)} />
          <StatisticsLine text="positive" value={(props.Good / (props.Good + props.Neutral + props.Bad)) * 100 + ' %'} />
      </tbody>
      </table>
    </div>
  )
}

const StatisticsLine = (props) => {
  return (
    <tr>
      <td>{props.text}</td>
      <td>{props.value}</td>
    </tr>
  )
}

const Button = (props) => {
  return (
    <button onClick={props.handleClick}>
      {props.text}
    </button>
  )
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  
  return (
    <div>
      <h1>give feedback</h1>
      <Button text="good" handleClick={() => setGood(good + 1)} />
      <Button text="neutral" handleClick={() => setNeutral(neutral + 1)} />
      <Button text="bad" handleClick={() => setBad(bad + 1)} />

     {good + neutral + bad === 0 ? (
        <p>No feedback given</p>
      ) : (
        <Statistics Good={good} Neutral={neutral} Bad={bad} />
      )}
    </div>
  )
}

export default App

