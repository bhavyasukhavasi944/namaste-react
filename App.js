const parent = React.createElement( "div",{ id:"parent"  },[
    React.createElement("div",{id: "child"},[
               React.createElement("h1",{},"hello h1"),
               React.createElement("h2",{},"hello h2"),
           ] ),
           React.createElement("div",{id: "child"},[
               React.createElement("h1",{},"hello h3"),
               React.createElement("h2",{},"hello h4"),
           ] ),
        ]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);