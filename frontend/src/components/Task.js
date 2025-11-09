import './Task.css';

const Task = (props) => {

    // console.log(props);
    // console.log(props.toString);

    //variable 
    const task = props.name;


    return (
        <div className='task-card'>
            {/* inside the curly braces it can run javascript */}
            <p>{task}</p>
            {/* here it assign two classes  */}
            <button className='task-button done-button'>Done</button>
            <button className='task-button delete-button'>Delete</button>
        </div>
    )
}


export default Task;