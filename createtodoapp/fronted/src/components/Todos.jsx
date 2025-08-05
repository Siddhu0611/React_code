// todos={
// title:"go to gym",
// description: "go to gym"

//}

//map function use kela ahe kiti pan todo render karyala
export function Todos({ todos }) {
  return (
    <div>
      {todos.map(function (todo, index) {
        return (
          <div key={index}>
            <h1>{todo.title}</h1>
            <h2>{todo.description}</h2>
            <button>
              {todo.completed == true ? "Completed" : "Completed"}
            </button>
          </div>
        );
      })}
    </div>
  );
}
