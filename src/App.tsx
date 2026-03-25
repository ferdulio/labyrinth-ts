import { useEffect, useMemo, useState } from 'react'
import './App.css'
import LabyrinthComponent from './components/LabyrinthComponent'
import { Labyrinth } from './labyrinth/Labyrinth'
// import IterativeGenerator from './labyrinth/IterativeGenerator'
import LoopErasedRandomWalkGenerator from './labyrinth/LoopErasedRandomWalkGenerator'

function App() {
  const labyrinth = useMemo(() => new Labyrinth(50, 50), [])
  const iterativeGenerator = useMemo(() => new LoopErasedRandomWalkGenerator(), [])
  // const iterativeGenerator = useMemo(() => new IterativeGenerator(), [])

  const [_, setTick] = useState(0);

  useEffect(() => {
    const generateWay = () => {
      setTick(t => {
        return t + 1
      });

      iterations++;

      iterativeGenerator.iteration();

      if (iterativeGenerator.hasFinished) {
        console.log(`removing interval: ticks=${iterations}`);
        clearInterval(interval);
      } else {
        console.log("iteration done")
      }
    }
    
    iterativeGenerator.initialize(labyrinth);

    let iterations = 0;
    const interval = setInterval(generateWay, 1);

    return () => { clearInterval(interval); }
  }, [labyrinth]);

  return (
    <>
      <section id="center">
        <LabyrinthComponent labyrinth={labyrinth} />
      </section>
    </>
  )
}

export default App
