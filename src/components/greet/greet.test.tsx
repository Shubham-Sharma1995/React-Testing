import { render,screen } from "@testing-library/react"
import { Greet } from "./Greet"

// test("Greet renders correctly",()=>{
//     //now create virtual dom where we test the assertions
//     render(<Greet/>)
//     // const textElement=screen.getByText('Hello')
//     const textElement=screen.getByText(/hello/i) //removes regex conditions
//     expect(textElement).toBeInTheDocument()
// })



//TDD Approach
test("Greet renders correctly",()=>{
    render (<Greet/>)
   const textElement= screen.getByText('Hello')
   expect(textElement).toBeInTheDocument()
})

test('Greet renders with a name', ()=>{
    render(<Greet name='Vishwas'/>)
    const textElement= screen.getByText('Hello Vishwas')
    expect(textElement).toBeInTheDocument()
})