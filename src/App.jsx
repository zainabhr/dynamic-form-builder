import  configs  from './config.js'
import './App.css'
import Inputs from './componoents/inputs'


  // let inputArray = [
  //   {"type": "text", 'label': 'John'},
  //   {"type": "select", 'label': 'select an option',"option":"[car1,car2,car3,car4]"},
  //   {"type": "email", 'label': 'enter your email'},
  //   {"type": "textarea", 'label': 'enter your suggestion'},
  //   {"type": "password", 'label': 'enter your password'},
  //   {"type": "file", 'label': 'select a file'},
  //   {"type": "date", 'label': 'select a date'},
  //   {"type": "color", 'label': 'select a color'},
  //   {"type": "time", 'label': 'select a time'},
  //   {"type": "url", 'label': 'select a url'},
  //   {"type": "tel", 'label': 'enter your phone'},
  //   {"type": "checkbox", 'label': 'Car' ,"value":"car","name": "car1"},
  //   {"type": "checkbox", 'label': 'bike' ,"value":"bike","name": "bike1"},
  //   {"type": "checkbox", 'label': 'bus' ,"value":"bus","name": "bus1"},
  //   {"type": "radio", 'label': 'Car' ,"value":"car","name": "car1"},
  //   {"type": "radio", 'label': 'bike' ,"value":"bike","name": "car1"},
  //   {"type": "radio", 'label': 'bus' ,"value":"bus","name": "car1"},
  //   {"type": "button", "value":"Click"},
  //   {"type": "submit", "value":"Submit"},
  //   {"type": "reset", "value":"reset"}

  // ]

  const inputElement = configs.map(input =>{
    return <Inputs type={input.type} label={input.label} option={input.option} name={input.name} value={input.value} />
  })

function App() {
  
  return (
    <>
      <h1>Hello, Welcome to our dynamic form builder!</h1>
      <div className='form-container'>
        {inputElement}
      </div>
      
    </>
  )
}

export default App
