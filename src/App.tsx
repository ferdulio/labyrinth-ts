import { useEffect, useMemo, useState } from 'react'
import './App.css'
import LabyrinthComponent from './components/LabyrinthComponent'
import { Labyrinth } from './labyrinth/Labyrinth'
import IterativeGenerator from './labyrinth/IterativeGenerator'
// import LoopErasedRandomWalkGenerator from './labyrinth/LoopErasedRandomWalkGenerator'
import ActionsPanel from './components/ActionsPanel'
import type { IIterativeAlgorithm } from './labyrinth/IIterativeAlgorithm'
import LabyrinthRender from './labyrinth/LabyrinthRender'
import { Center, Flex } from '@chakra-ui/react'

function App() {
  const [labyrinth, setLabyrinth] = useState(() => new Labyrinth(10, 10));
  const [labyrinthRender, setLabyrinthRender] = useState<LabyrinthRender | null>(null);
  // const iterativeGenerator = useMemo(() => new LoopErasedRandomWalkGenerator(), []);
  const [algorithm, setAlgorithm] = useState<IIterativeAlgorithm | null>(() => new IterativeGenerator());
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const runIteration = () => {
      setTick(t => {
        return t + 1;
      });
    }

    const interval = setInterval(runIteration, 100);
    return () => { 
      clearInterval(interval); 
    }
  }, []);

  useEffect(() => {
      if (algorithm === null) {
        return;
      } else if (!algorithm.isInitialized) {
        algorithm.initialize(labyrinth);
      }

      algorithm.iteration();
      setLabyrinthRender(new LabyrinthRender(labyrinth));

      if (algorithm.hasFinished) {
        setAlgorithm(null);
      }
  }, [tick]);

  return (
    <>
      <Center maxWidth='1200px' height='100%' paddingTop='100px'>
        {
          labyrinthRender ? <LabyrinthComponent labyrinthRender={labyrinthRender} /> : null
        }
        
      </Center>

      <ActionsPanel currentAlgorithmName={algorithm?.algorithmName}/>
    </>
  )
}

export default App
