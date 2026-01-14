
import Todo from './component/Todo'
import { ToastContainer, toast } from 'react-toastify';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

const App = () => {
  return (

    <div>
      <ToastContainer/>
      <Todo/>
    </div>
  )
}

export default App