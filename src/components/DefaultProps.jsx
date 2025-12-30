import { Component } from "react"

export default class DefaultProps extends Component{
    constructor(props){
        super(props)
    }
    //this is giving the default props in class
    static defaultProps={
        email:'nani@123gmail.com',
        gender:'Male'
    }
    render(){
        console.log(this.props)
        return( <div>
            <p>{this.props.email
                }</p>
        </div>
        )
    }
}