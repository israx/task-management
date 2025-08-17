import './App.css'
import { useState } from 'react';
import { useTasks } from './hooks/useTasks';
import { TaskComponent } from './components/TaskComponent';

function App() {
    const [formData, setFormData] = useState({ task: '', description: '', status: '' });
    const {tasks, handleDeletTask} = useTasks();
    console.log(tasks)
    const handleChange = (e: any) => {
        const { name, value } = e.target;
        console.log({name, value})
        setFormData(prev => ({ ...prev, [name]: value }))
    }
    const handleSubmit = (e: any) => {
        e.preventDefault();
        // add validations;
        console.log(formData);
    }
    return (
        <>
            <div className="App">
                <header className="App-header">
                    <h1>Task Management</h1>
                    <p>Barebones React app with TypeScript</p>
                </header>

            </div>
            <div>
                <form  className='form-container'>
                    <label>
                        Task:
                        <input 
                        type="text" 
                        onChange={handleChange} 
                        name="task"  
                        value={formData.task}/>
                    </label>
                    <label>
                        Description:
                        <input 
                        type="text" 
                        onChange={handleChange} 
                        name="description"
                        value={formData.description}
                        />
                    </label>
                    <label>
                        Status:
                        <input 
                        type="text" 
                        onChange={handleChange} 
                        name="status" 
                        value={formData.status}
                        />
                    </label>
                    <button onClick={handleSubmit}>submit</button>
                </form>

                <div className='task-container'>
                    {tasks.map((task:any)=><TaskComponent key={task.title} {...task} handleDelete={handleDeletTask}/>)}
                </div>
            </div>

        </>
    )
}

export default App
