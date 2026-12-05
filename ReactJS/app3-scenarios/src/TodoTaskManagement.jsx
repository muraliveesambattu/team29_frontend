import { Component } from "react";

class TodoTaskManagement extends Component {
    constructor() {
        super();
        this.state = {
            task: {
                taskId: "",
                taskTitle: "",
                description: "",
                priority: "",
                status: "",
                dueDate: ""
            },
            searchInput: "",
            editIndex: null,
            filteredTasks: [],
            tasks: [
                {
                    taskId: '1',
                    taskTitle: 'office work',
                    description: 'Task 1 description',
                    priority: 'High',
                    status: 'In Progress',
                    dueDate: '2026-11-15'
                },
                {
                    taskId: '2',
                    taskTitle: 'project work',
                    description: 'Task 2 description',
                    priority: 'Medium',
                    status: 'Pending',
                    dueDate: '2026-11-18'
                },
                {
                    taskId: '3',
                    taskTitle: 'Class work',
                    description: 'Task 3 description',
                    priority: 'Low',
                    status: 'Completed',
                    dueDate: '2026-11-10'
                },
                {
                    taskId: '4',
                    taskTitle: 'Random work',
                    description: 'Task 4 description',
                    priority: 'High',
                    status: 'On Hold',
                    dueDate: '2026-11-20'
                },
                {
                    taskId: '5',
                    taskTitle: 'Task 5',
                    description: 'Task 5 description',
                    priority: 'Medium',
                    status: 'In Progress',
                    dueDate: '2026-11-25'
                }
            ]
        }
    }
    handleChange = (e) => {
        const newTask = { ...this.state.task };
        newTask[e.target.name] = e.target.value;
        this.setState({ task: newTask });
    }

    handleSubmit = () => {
        console.log(this.state.task);
        const newTasks = [...this.state.tasks, this.state.task];
        this.setState({ tasks: newTasks });
        this.handleClearForm();
    }
    handleClearForm = () => {
        const newTask = {
            taskId: "",
            taskTitle: "",
            description: "",
            priority: "",
            status: "",
            dueDate: ""
        }
        this.setState({ task: newTask });
    }

    handleEdit = (i) => {
        const newTask = [...this.state.tasks][i]
        this.setState({ task: newTask, editIndex: i });
    }
    handleDelete = (i) => {
        const newTasks = [...this.state.tasks];
        newTasks.splice(i, 1);
        this.setState({ tasks: newTasks });
    }
    handleUpdate = () => {
        const newTasks = [...this.state.tasks];
        newTasks[this.state.editIndex] = this.state.task;
        this.setState({ tasks: newTasks, editIndex: null });
        this.handleClearForm();
    }
    handleSearchInput = (e) => {
        this.setState({ searchInput: e.target.value })

        if (e.target.value.length > 1) {
            const newTasks = this.state.tasks.filter((task) => {
                // return task.taskTitle == e.target.value 
                return task.taskTitle.toLocaleLowerCase().indexOf(e.target.value) > -1
            })
            this.setState({ filteredTasks: newTasks })
        } else {
            this.setState({ filteredTasks: [] })
        }

    }

    handleComplete = (i) => {
        const allTasks = [...this.state.tasks];
        allTasks[i].status = "Completed";
        this.setState({ tasks: allTasks })
    }
    render() {
        const { taskId, taskTitle, description, priority, status, dueDate } = this.state.task

        return <>
            <h2>Todo Task Management</h2>

            <form id="taskForm">

                <label htmlFor="taskId">Task ID</label>
                <input type="text" name="taskId" placeholder="Enter Task ID" value={taskId} onChange={(e) => { this.handleChange(e) }} /> <br />

                <label htmlFor="taskTitle">Task Title</label>
                <input type="text" name="taskTitle" placeholder="Enter Task Title" value={taskTitle} onChange={(e) => { this.handleChange(e) }} /><br />

                <label htmlFor="description">Description</label>
                <textarea name="description" rows="3"
                    placeholder="Enter Description" value={description} onChange={(e) => { this.handleChange(e) }}></textarea> <br />

                <label htmlFor="priority">Priority</label>
                <select name="priority" value={priority} onChange={(e) => { this.handleChange(e) }}>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>
                <br />
                <label htmlFor="status">Status</label>
                <select name="status" value={status} onChange={(e) => { this.handleChange(e) }}>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="On Hold">On Hold</option>
                </select>
                <br />
                <label htmlFor="dueDate">Due Date</label>
                <input type="date" name="dueDate" value={dueDate} onChange={(e) => { this.handleChange(e) }} />
                <br />
                {this.state.editIndex == null ? <button type="button" onClick={this.handleSubmit}>Submit Task</button> : <button type="button" onClick={this.handleUpdate}>Update Task</button>}

            </form>

            <hr />

            <input type="text" name="searchInput" onChange={(e) => { this.handleSearchInput(e) }} placeholder="Search Tasks here .... " style={{ height: 30 }} />
            <br />
            <table border={1}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Task Title </th>
                        <th>Description </th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Due Date</th>
                        <th>Edit</th>
                        <th>Delete</th>
                        <th>Mark Completed</th>
                    </tr>
                </thead>
                <tbody>
                    {this.state.filteredTasks.length > 0 ? this.state.filteredTasks.map((task, i) => {
                        return <tr key={i} style={{
                            backgroundColor: task.status === "Completed" ? "green" : "white",
                            color: task.status === "Completed" ? "white" : "black"
                        }}>
                            <td>{task.taskId}</td>
                            <td>{task.taskTitle}</td>
                            <td>{task.description}</td>
                            <td>{task.priority}</td>
                            <td>{task.status}</td>
                            <td>{task.dueDate}</td>
                            <td><button onClick={() => { this.handleEdit(i) }}>Edit Task</button></td>
                            <td><button onClick={() => { this.handleDelete(i) }}>Delete Task</button></td>
                            <td><button onClick={() => { this.handleComplete(i) }}>Complete Task</button></td>
                        </tr>
                    }) : this.state.tasks.map((task, i) => {
                        return <tr key={i} style={{
                            backgroundColor: task.status === "Completed" ? "green" : "white",
                            color: task.status === "Completed" ? "white" : "black"
                        }}>
                            <td>{task.taskId}</td>
                            <td>{task.taskTitle}</td>
                            <td>{task.description}</td>
                            <td>{task.priority}</td>
                            <td>{task.status}</td>
                            <td>{task.dueDate}</td>
                            <td><button onClick={() => { this.handleEdit(i) }}>Edit Task</button></td>
                            <td><button onClick={() => { this.handleDelete(i) }}>Delete Task</button></td>
                            <td><button onClick={() => { this.handleComplete(i) }}>Complete Task</button></td>
                        </tr>
                    })}

                </tbody>
            </table>
        </>
    }
}

export default TodoTaskManagement