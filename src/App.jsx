import Doctorcard from "./component/Doctorcard";
import Navbar from "./component/Navbar";
import Section from "./component/Section";

function App() {
  return (
    <>
      <div>
        <Navbar />
      </div>

      <div>
        <Section />
      </div>

     <div className='doctorcontainer'>
        <Doctorcard name='Varun' specialization='Radiologist' gender='male'/>
        <Doctorcard name='Pavan' specialization='Pediatrician' gender='male'/>
        <Doctorcard name='RamAi' specialization='Urologist' gender='male'/>
        <Doctorcard name='hemateja' specialization='psychology' gender='male'/>
        <Doctorcard name='Ravi Varma' specialization='Ophthalmologist' gender='male'/>
      </div>
    </>
  );
}

export default App;