
const API_URL = "https://playground.4geeks.com/todo"
const USER = "PedroFr"

export const getTasks = async (setTaskList) => {
    const response = await fetch(`${API_URL}/users/${USER}`)
    if (!response) {
        console.log("Not Ok")
        return
    }
    // createuser

    const data = await response.json()
    // console.log(data.todos)
    setTaskList(data.todos)
}

export const createTodo = async (task, setTask, setTaskList) => {
    const response = await fetch(`${API_URL}/todos/${USER}`,
        {
            method: "POST",
            body: JSON.stringify({
                "label": task,
                "is_done": false,
            }),

            headers: {
                "Content-type": "application/json"
            }
        }
    )
    if(response.ok){
        getTasks(setTaskList)
        setTask("")
    }
}

export const createUser = async (userName) => {
    const response = await fetch(`${API_URL}/users/${userName}`,
         {
            method: "POST",
            body: JSON.stringify({
                "label": userName,
                "is_done": false,
            }),

            headers: {
                "Content-type": "application/json"
            }
        }
    )

    if(!response){

    }

    // console.log(response)
    

}
