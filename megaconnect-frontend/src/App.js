import './App.css';
import React, { Component } from "react";
import axios from "axios";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      viewCompleted: false,
      wordList: [],
      groupList: [],
      selectedWord: null,
      selectedGroup: null,
      score: 0,
      mistakes: 0
    };
  }

  componentDidMount() {
    this.refreshList();
    this.getGroups();
  }

  refreshList = () => {
    axios
      .get("/api/words/")
      .then((res) => this.setState({ wordList: res.data.map(obj => ({...obj, mergedWords: [obj.title], completed: false})) }))
      .catch((err) => console.log(err));
  };

  getGroups = () => {
    axios
      .get("/api/groups/")
      .then((res) => this.setState({ groupList: res.data }))
      .catch((err) => console.log(err));
  }

  // displayCompleted = (status) => {
  //   if (status) {
  //     return this.setState({ viewCompleted: true });
  //   }

  //   return this.setState({ viewCompleted: false });
  // };

  removeWord = (wordId) => {
    const newWordList = this.state.wordList.filter((word) => word.id !== wordId);
    this.setState({wordList: newWordList});
  }

  selectWord = (item) => {
    // If there is a word selected already
    if (this.state.selectedWord) {
      // If click on same word twice
      if (this.state.selectedWord === item.id) {
        return this.setState({selectedWord: null});
      }
      // If the new word selected shares a group with previous selected word
      if (this.state.selectedGroup === item.group.id) {
        const mergedWord = this.state.wordList.filter((word) => word.id === this.state.selectedWord)[0];
        item.mergedWords.push(...mergedWord.mergedWords);
        this.removeWord(this.state.selectedWord);
        // If completed a group
        if (item.mergedWords.length === this.state.groupList.filter((group) => group.id === item.group.id)[0].words.length) {
          item.completed = true;
        }
        return this.setState({selectedWord: null, score: this.state.score+1});
      } else {
        // If group does not match
        return this.setState({selectedWord: null, mistakes: this.state.mistakes+1});
      }
    }
    // If no other word selected
    return this.setState({selectedWord: item.id, selectedGroup: item.group.id});
  }

  renderButtonStyled = (item) => {
    if (item.completed) {
      return (
        <button
          className="unselected-word complete"
          title={item.group.title}
        >
          <b>
            {item.group.title}
            <span className="word-count">
              Complete
            </span>
          </b>
        </button>);
    } else if (item.mergedWords.length > 1) {
      return (
        <button
          className={this.state.selectedWord === item.id ? "selected-word" : "unselected-word"}
          title={item.group.title}
          onClick={() => this.selectWord(item)}
        >
          <b>
            {item.mergedWords.toString()}
            <span className="word-count">
              {item.mergedWords.length >= 3 ? ` (${item.mergedWords.length})` : null}
            </span>
          </b>
        </button>);
    } else {
      return (
        <button
          className={this.state.selectedWord === item.id ? "selected-word" : "unselected-word"}
          title={item.group.title}
          onClick={() => this.selectWord(item)}
        >
          {item.mergedWords.toString()}
          <span className="word-count">
            {item.mergedWords.length >= 3 ? ` (${item.mergedWords.length})` : null}
          </span>
        </button>);
    }
  }

  renderWords = (row) => {
    return row.map((word) => (<td key={word.id} className="item justify-content-between align-items-center">
        {this.renderButtonStyled(word)}
      </td>))
  }

  renderItems = () => {
    const newItems = this.state.wordList;
    const groupCount = this.state.groupList.length;
    const wordCount = this.state.wordList.length;
    const wordsPerGroup = Math.floor(wordCount/groupCount);

    // One row per group
    const rows = [];

    for (let i = 0; i < newItems.length; i += wordsPerGroup) {
      const rowItems = newItems.slice(i, i + wordsPerGroup);
      rows.push(rowItems);
    };

    return rows.map((row) => (<tr
        className="row justify-content-center align-items-center"
      >
        {this.renderWords(row)};
      </tr>))
  }

    

  render() {
    return (
      <main className="container">
        <div>Make {this.state.groupList.length} groups by combining two at a time.  Score: {this.state.score}  Mistakes: {this.state.mistakes}</div>
        <table className="the-table">
          <tbody>
          {this.renderItems()}
          </tbody>
        </table>
      </main>
    );
  }
}

export default App;