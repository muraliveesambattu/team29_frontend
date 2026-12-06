import ClickCounter from "./Components/ClickCounter"
import ClickCounterHOC from "./Components/ClickCounterHOC"
import HoverCount from "./Components/HoverCount"
import HoverCounterHOC from "./Components/HoverCounterHOC"


function App() {

  return (
  <>
    {/* <ClickCounter/>
    <hr />
    <HoverCount/> */}

    <ClickCounterHOC/>
    <hr />
    <HoverCounterHOC/>
  </>

  )
}

export default App
