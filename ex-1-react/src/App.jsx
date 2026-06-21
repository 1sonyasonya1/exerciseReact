import './App.css'
import './Ex.css'
import { AGE1, AGE2, NAME } from "./data";
import Greeting from './Exercise2';
import AccessMessege from './Exercise';

function App() {

  return (
    <>
      <AccessMessege age={AGE1} />
      <AccessMessege age={AGE2} />
      <Greeting name={NAME} />
    </>
  )
}

export default App
