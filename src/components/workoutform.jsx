import { useState } from 'react'

export default function WorkoutForm() {
    const [name, setName] = useState('');
    const [duration, setDuration] = useState(0);
    const [calories, setCalories] = useState(0);

    const total = duration * calories; 

    const reset = () => {
        setName('');
        setDuration(0);
        setCalories(0);
    }
    const BurnSummary = () => {
        return (
            <div>
                <h1>Burn Summary</h1>
                <h3>Details Below</h3>
                <p> Name: <strong>{name}</strong> <br />
                    Duration: <strong>{duration}</strong> <br/>
                    Calories: <strong>{calories}</strong> <br/>

                    Total burn: <strong>{total}</strong>
                </p>
            </div>
        )
    }

    return (
        <div className="view-container">
            <div className="view">
                <div className="view-header">
                    <h1>Workout Form</h1>
                </div>
                <div>
                    <h2>Exercise Name</h2>
                    <input type="text"
                        placeholder="Enter your exercise name"
                        value={name}
                        onChange={(event) => setName(event.target.value)} />

                    <h2>Duration</h2>
                    <input type="number"
                        placeholder="Enter Duration"
                        value={duration}
                        onChange={(event) => setDuration(Number(event.target.value))} />

                    <h2>Calories Per Minute</h2>
                    <input type="number"
                        placeholder="Enter Calories per minute"
                        value={calories}
                        onChange={(event) => setCalories(Number(event.target.value))} />


                    <button onClick={reset}>Clear Log</button>
                    <div><BurnSummary /></div>
                </div>
            </div>
        </div>
    )
}
