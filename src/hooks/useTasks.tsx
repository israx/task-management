import { useEffect, useState, useCallback } from 'react'

const randomId = Math.random()*99;
const baseEndpoint = 'http://localhost:3001'
const getTasks = async () => {
    const tasks = await fetch(baseEndpoint + '/tasks', {
        'method': 'GET'
    })
    return await tasks.json();
}

const getTask = async (taskId: string) => {
    const tasks = await fetch(baseEndpoint + '/task/' + taskId, {
        'method': 'GET'
    })
    return await tasks.json();
}

const deleteTask = async (taskId: string) => {
    const tasks = await fetch(baseEndpoint + '/task/' + taskId, {
        'method': 'DELETE'
    })

}

export const useTasks = () => {
    const [tasks, setTasks] = useState<any>([]);
    const [ pending, setIsPending] = useState(false);

    useEffect(() => {
        fetchTasks();
    }, [])

    const fetchTasks = useCallback(async () => {

        try {
            setIsPending(true)

            const tasksIds = await getTasks() as string[];
            const tasks = await Promise.all(tasksIds.map(async (id) => getTask(id)));
            console.log({ tasks });
            setTasks(tasks)

        } catch (error) {

        } finally {
            setIsPending(false)
        }
    }, [])

    const handleDeletTask = useCallback(async (taskId: string) => {
        try {
            await deleteTask(taskId);
            await fetchTasks()
        } catch (error) {
            console.log("unable to delete task", error)
        }

    }, [])

    return { tasks, handleDeletTask, pending }
}