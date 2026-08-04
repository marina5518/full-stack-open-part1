const Header = (props) => {
  return(
    <div>
    <p>
      Welcome to {props.course} course
    </p>
    </div>
  )
}

const Part = (props) => {
  return(
    <>
    <p> Part Name is: {props.part} and Number of Exercises =  {props.exercises}</p>
   
    </>
  )
}

const Content = (props) => {
  console.log({props})
  return(
    <>
    <Part part = {props.parts[0].part} exercises = {props.parts[0].exercises} />
    <Part part = {props.parts[1].part} exercises = {props.parts[1].exercises} />
    <Part part = {props.parts[2].part} exercises = {props.parts[2].exercises} />
    </>
  )
}


const Total = (props) => {
  return(
    <>
      <p> Total Number of Exercises = {props.total[0].exercises +
        props.total[1].exercises + props.total[2].exercises } </p>
    </>
  )
}

const App = () => {
  const course = {
    name: 'Half Stack application development',
    content: [
    {part: 'Fundamentals of React', exercises: 10 },
    {part: 'Using props to pass data', exercises: 7}, 
    {part: 'State of a component', exercises: 14} ]
    }

  return (
    <div>
      <Header course = {course.name}/>

      <Content parts = {course.content}/>
      
      <Total total = {course.content} />
    </div>
  )
}

export default App
