import ReactMemo from "./ReactMemo"
import UseMemo from "./useMemo"
import React from "react"

const App = () => {
    return(
        <div>
            <UseMemo />
            <hr />
            <ReactMemo />
        </div>
    )
}

export default App;

