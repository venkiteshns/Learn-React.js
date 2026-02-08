const heading = React.createElement("h1",{id:"heading"},"Hellooo React")

const parent = React.createElement("div",{id:"parent"},
    React.createElement("div",{id:"child"},[heading,heading])
)

const root = ReactDOM.createRoot(document.getElementById('root'))

root.render(parent)