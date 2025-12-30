import { Component } from "react";
// import Child from "./Child";
import Cards from "./Cards";
// import cardDetials from "./data";
import DefaultProps from "./components/DefaultProps";
export default class App extends Component{
  render(){
    return <>
       {/* <h1>nani</h1> */}
      {/* <Child name='nani' age={21}/>
      <Child name='raju' age={29}/>
      <Child name='ravi' age={18}/> */}
      {/* <Cards 
      ImgSrc='https://cms-images.udemycdn.com/96883mtakkm8/9Gj6y7OdRKhBmHkgJ9lWV/4589dcd6feb8009798924f70f515b731/generative-ai.png'
        Des="Generative AI" bool={true} undef={undefined} null={null} arr={[1,2,3]} obj={{name:'nani',age:20} }
      /> */}

      {/* {cardDetials.map(item=><Cards ImgSrc={item.ImgSrc} Des={item.Des}/>)} */}
      {/* <Cards/> */}

        <DefaultProps
        name='nani'
        mbl={9398959741}
        />
     
      
    </>
  }
}