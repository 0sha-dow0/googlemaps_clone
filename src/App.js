import { EnvProvider } from '@praxis/component-runtime-env'
import Layouts from './Layouts'

const App = () => {
  return (
    <EnvProvider configPath={'/config.json'}>
      <Layouts />
    </EnvProvider>
  )
}

export default App
