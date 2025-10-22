import { useEffect, useMemo, useReducer } from "react"
import ActivityList from "./Components/ActivityList"
import CalorieTraker from "./Components/CalorieTraker"
import Forms from "./Components/Forms"
import { ActivityReducer, initialState } from "./Reducer/Activity-reducer"

function App() {

  const [state, dispatch] = useReducer(ActivityReducer, initialState)

  useEffect(() => {
    localStorage.setItem('activities', JSON.stringify(state.activities))
  }, [state.activities])

  const canRestartApp = () => useMemo (() => state.activities.length, [state.activities])

  return (
    <>
      <header className=" bg-lime-600 py-3">
        <div className=" max-w-4xl mx-auto flex justify-between items-center">
          <h1 className=" text-center text-lg font-bold text-white uppercase">
            Contador de calorias
          </h1>

          <button
            className="bg-gray-800 hover:bg-gray-900 p-2 font-bold uppercase text-white cursor-pointer 
            rounded-lg text-sm disabled:opacity-10"
            disabled={!canRestartApp()}
            onClick={() => dispatch({type: 'restart-Application'})}
          >
            Reiniciar App
          </button>
        </div>
      </header>

      <section className="bg-lime-500 py-20 px-50">
        <div className=" max-w-4xl mx-auto">
          <Forms
            dispatch={dispatch}
            state={state}
          />
        </div>
      </section>

      <section
        className="bg-gray-800 py-10"
      >
        <div className="max-w-4xl mx-auto">
          <CalorieTraker 
            activities={state.activities}
          />
        </div>

      </section>

      <section className=" p-10 mx-auto max-w-4xl ">

        <ActivityList 
          activities={state.activities}
          dispatch={dispatch}
        />

      </section>
    </>
  )
}

export default App
