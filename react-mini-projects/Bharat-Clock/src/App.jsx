import ClockHeading from './components/ClockHeading';
import ClockSlogan from './components/ClockSlogan';
import ClockTime from './components/ClockTime';
import './App.css';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';

function App() {
  return(
    <center>
      <ClockHeading/>
      <ClockSlogan/>
      <ClockTime/>
    </center>
  );
}

export default App
