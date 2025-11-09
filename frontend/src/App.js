
import './App.css';
import Task from './components/Task';


function App() {

  // from api
  const tasks = [
    {
      id: 1,
      name: "Task 1",
      description: "Task 1 Description "
    }, {
      id: 2,
      name: "Task 2",
      description: "Task 2 Description"
    }, {
      id: 3,
      name: "Task 3",
      description: "Task 3 Description"
    },
    {
      id: 4,
      name: "Task 4",
      description: "Task 4 Description"
    }];

  return (

    // here it can only be one element
    // look carefully - one div here
    <div className="app">
      {/* <Task name="Task 1" text="Task 1 Description" />
      <Task name="Task 2" text="Task 2 Description" />
      <Task name="Task 3" text="Task 3 Description" /> */}

      {/* <Task name={tasks[0].name} text={tasks[0].description} />
      <Task name={tasks[1].name} text={tasks[1].description} />
      <Task name={tasks[2].name} text={tasks[2].description} /> */}
      {
        tasks.map(task => (
          <Task key={task.id} name={task.name} text={task.description} />
        ))
      }

    </div>
  );
}

export default App