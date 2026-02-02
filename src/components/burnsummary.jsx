
function burnsummary(setName, setDuration, setCalories, totalValue) {

    return (
        <div>
            <h1>Burn Summary</h1>
            <h3 >Details Below</h3>
            <p>Name: {setName}<br /> Duration: {setDuration} <br />
                Calories: {setCalories} <br />
                <button onClick={calcu} >calculate</button>
                Total burn: {totalValue}
            </p>
        </div>

    )
}

export default burnsummary