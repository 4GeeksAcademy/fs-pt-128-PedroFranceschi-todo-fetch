import React, { useEffect, useState } from "react";
import { createTodo, getTasks } from "./ApiServices";

//create your first component
const Home = () => {
	const [task, setTask] = useState("")
	const [taskList, setTaskList] = useState([])
	//New state for USER
	const [userName, setUserName] = useState("")

	// NUEVA ASIGNACION UTILIZANDO FETCH

	useEffect(() => {
		getUser(userName)
		getTasks(setTaskList)
		// console.log(taskList)
	}, [])
	
	const getUser = () => {
		if (userName.trim() == "") {
			return
		}
		setUserName(userName)
		//enero 13
		createUser(userName)
		// console.log(userName)
	}

	// FIN NUEVA ASIGNACION UTILIZANDO FETCH

	const handleKey = (e) => {
		if (e.key == "Enter") {
			createTodo(task, setTask, setTaskList);
		}
	};

	const deleteTask = (indexTask) => {
		setTaskList(
			taskList.filter((task, index) => index !== indexTask)
		)
	}


	return (
		<section className="vh-100">

			{/* User text field */}
			<div className="container py-3">
				<div className="container d-flex justify-content-between align-items-center mb-2">
					<p className="m-0">{userName}</p>
				</div>
			</div>

			{/* task text field */}
			<div className="container pb-5">
				<div className="input-group mb-3">
					<input
						type="text" className="form-control" placeholder="New Task"
						value={task} name="inputTask"
						onChange={(e) => setTask(e.target.value)} onKeyDown={handleKey}
					/>
					<button className="btn btn-outline-success" type="button" onClick={ () => {createTodo(task, setTask, setTaskList)}}>
						Add
					</button>
				</div>

				{/* Section for showing new tasks */}
				<div className="container py-3">
					{taskList.length === 0 ? (
						<div className="container d-flex justify-content-between align-items-center mb-2">
							<p className="m-0">No tasks to be done, Go rest!</p>
						</div>
					) : (
						taskList.map((task) => (
							<div key={task.id} className="container d-flex justify-content-between align-items-center mb-2">
								<p className="m-0">{task.label}</p>
								<button
									type="button"
									className="btn btn-warning"
									onClick={() => deleteTask(task.id)}> X
								</button>
							</div>
						))
					)}
				</div>

				<div className="container d-flex justify-content-between align-items-center mb-2">
					<button
						type="button"
						className="btn btn-danger"
						// onClick={() => deleteTask(index)}
						> Delete all Tasks!
					</button>
				</div>

			</div>
		</section>
	);
};

export default Home;