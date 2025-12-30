import { Component } from "react";

export default class Child extends Component{
    constructor(props){
        super(props)
    }
    render(){
        console.log(this.props)
        return(
           <>
            <h1>welcome to Props</h1>
            <p>my name is {this.props.name} and my age is {this.props.age}</p>
            </>
        )
    }
}