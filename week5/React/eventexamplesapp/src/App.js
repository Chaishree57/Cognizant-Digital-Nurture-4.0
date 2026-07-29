import React, { Component } from "react";
import CurrencyConvertor from "./Components/CurrencyConverter";

class App extends Component {

    constructor(props) {

        super(props);

        this.state = {

            count: 0

        };

    }

    increment = () => {

        this.setState({

            count: this.state.count + 1

        });

    };

    decrement = () => {

        this.setState({

            count: this.state.count - 1

        });

    };

    sayHello = () => {

        alert("Hello! Have a Nice Day.");

    };

    increase = () => {

        this.increment();

        this.sayHello();

    };

    sayWelcome = (message) => {

        alert(message);

    };

    handleClick = (event) => {

        alert("I was clicked");

        console.log(event);

    };

    render() {

        return (

            <div style={{ textAlign: "center", marginTop: "30px" }}>

                <h1>React Event Handling</h1>

                <h2>Counter : {this.state.count}</h2>

                <button onClick={this.increase}>
                    Increment
                </button>

                &nbsp;

                <button onClick={this.decrement}>
                    Decrement
                </button>

                <br /><br />

                <button
                    onClick={() => this.sayWelcome("Welcome")}
                >
                    Say Welcome
                </button>

                <br /><br />

                <button
                    onClick={this.handleClick}
                >
                    OnPress
                </button>

                <hr />

                <CurrencyConvertor />

            </div>

        );

    }

}

export default App;