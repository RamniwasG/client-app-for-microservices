import './App.css';
import Posts from './components/Posts';

function App() {
  return (
    <div className="container mx-auto p-4">
      <div className='text-3xl font-bold text-center'>Microservices with React and Node.js</div>
      <div className='w-100 max-w-md'>
        <Posts />
      </div>
    </div>
  );
}

export default App;
