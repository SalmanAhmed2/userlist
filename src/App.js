import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import UserList from './Components/UserList.jsx';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

function App() {
  return (
    <div className="App">
     <UserList/>
    </div>
  );
}

export default App;
