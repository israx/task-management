
interface TaskComponentProps {
    title: string;
    description: string;
    status: string;
    id:string;
    handleDelete:Function
}
export const TaskComponent = ({ title, description, status, id, handleDelete }: TaskComponentProps) => {
    return <div className="task-component">
        <h4>{title}</h4>
        <div>{description}</div>
        <div>
            <b>
                Status: 
            </b>
            {status}
        </div>
        <button onClick={()=>handleDelete(id)}>delete</button>
    </div>
}