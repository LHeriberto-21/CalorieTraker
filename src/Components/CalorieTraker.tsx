import { useMemo } from "react"
import type { Activity } from "../Types"
import CaloryDisplay from "./CaloryDisplay"

type CalorieTrakerProps = {
	activities: Activity[]
}

export default function CalorieTraker({ activities }: CalorieTrakerProps) {

	const caloriesConsumed = useMemo(() => activities.reduce((total, activity) => activity.category === 1 ?
		total + activity.calories : total, 0)
		, [activities])
	const caloriesBurned = useMemo(() => activities.reduce((total, activity) => activity.category === 2 ?
		total + activity.calories : total, 0)
		, [activities])

	const netCalories = useMemo (() =>caloriesConsumed - caloriesBurned, [activities])
	return (
		<>
			<h2 className="text-4xl font-black text-white text-center">Resumen de calorias</h2>
			<div
				className="flex flex-col items-center md:flex-row md:justify-between gap-5 mt-10"
			>

				<CaloryDisplay
					calories={caloriesConsumed}
					text="Consumidas"
				/>

				<CaloryDisplay
					calories={caloriesBurned}
					text="Quemadas"
				/>
				<CaloryDisplay
					calories={netCalories}
					text="Deficit"
				/>


			</div>
		</>
	)
}
