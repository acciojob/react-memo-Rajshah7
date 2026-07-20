import React, { useMemo, useState } from "react";

const UseMemo = () => {

    const [todos,setTodos]  = useState(["Todo 1"]);
    const [count,setCount] = useState(0);

    const addTodos =  () =>{
        setTodos((prev) => [...prev,"New Todo"]);
    }

    const expensiveCalculation = (num) => {
        console.log("Calculating...");

    let result = 0;

    for (let i = 0; i < 100000000; i++) {
      result += num;
    }

    return result;

    }

    const calculation = useMemo(() => expensiveCalculation(count),[count]);
    return(
        <div>
            <h1>React.useMemo</h1>

            <h2>My todos</h2>

            {todos.map((todo,index) => (
                <p key={index}>{todo}</p>
            ))}

            <button onClick={addTodos}>Add Todo</button>

            <hr />

      Count: {count}

      <button onClick={() => setCount(count + 1)}>+</button>

      <h2>Expensive Calculation</h2>

      <p>{calculation}</p>
        </div>
    )
}

export default UseMemo;