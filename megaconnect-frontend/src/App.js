// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;
import React, { Component } from "react";
import axios from "axios";

// const words = [
//   {
//     id: 1,
//     title: "Feta",
//     group: "Cheeses",
//   },
//   {
//     id: 2,
//     title: "Wensleydale",
//     group: "Cheeses",
//   },
//   {
//     id: 3,
//     title: "Palkia",
//     group: "Pokemon",
//   },
//   {
//     id: 4,
//     title: "Giratina",
//     group: "Pokemon",
//   },
// ];

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      viewCompleted: false,
      wordList: [],
    };
  }

  componentDidMount() {
    this.refreshList();
  }

  refreshList = () => {
    axios
      .get("/api/words/")
      .then((res) => this.setState({ wordList: res.data }))
      .catch((err) => console.log(err));
  };

  // displayCompleted = (status) => {
  //   if (status) {
  //     return this.setState({ viewCompleted: true });
  //   }

  //   return this.setState({ viewCompleted: false });
  // };

  renderItems = () => {
    // const { viewCompleted } = this.state;
    const newItems = this.state.wordList;

    return newItems.map((item) => (
      <li
        key={item.id}
        className="list-group-item d-flex justify-content-between align-items-center"
      >
        <span
          className={`todo-title mr-2`}
          title={item.group}
        >
          {item.title} - {item.group}
        </span>
      </li>
    ));
  };

  render() {
    return (
      <main className="container">
        <h1 className="text-white text-uppercase text-center my-4">Todo app</h1>
        <div className="row">
          <div className="col-md-6 col-sm-10 mx-auto p-0">
            <div className="card p-3">
              <ul className="list-group list-group-flush border-top-0">
                {this.renderItems()}
              </ul>
            </div>
          </div>
        </div>
      </main>
    );
  }
}

export default App;