import { memo, useState } from "react"

const TodoList = memo(({todos}) => {
    return(
        <ul>
            {todos.map((todo,index) => (
                <li key={index}>{todo}</li>
            ))}
        </ul>
    )
})

const ReactMemo = () => {
    const [todos,setTodos] = useState([
        "HTML",
        "CSS",
        "JavaScript",
        "React"
    ]);

    const [skill,setSkill] = useState("");

    const addSkill = () =>{
        if(skill.length <= 5){
            alert("Skill must be more than 5 characterrs");
            return;
        }

        setTodos((prev) => [...prev,skill]);
        setSkill("");
    }

    return(
        <div>
            <h1>React.memo</h1>

            <input 
                type="text"
                value={skill}
                onChange={(e) => setSkill(e.target.value)}
            />
            
            <button onClick={addSkill}>Add Skill</button>

            <TodoList todos={todos}/>
        </div>
    )
}

export default ReactMemo;