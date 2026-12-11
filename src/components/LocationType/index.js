import './index.css'

const LocationType = props => {
  const {onChangeLocation, selectedLocations} = props

  return (
    <div>
      <div className="checkbox-container">
        <input
          id="Hyderabad"
          className="checkbox"
          type="checkbox"
          value="Hyderabad"
          checked={selectedLocations.includes('Hyderabad')}
          onChange={onChangeLocation}
        />
        <label htmlFor="Hyderabad" className="salary-label-para">
          Hyderabad
        </label>
      </div>

      <div className="checkbox-container">
        <input
          id="Bangalore"
          className="checkbox"
          type="checkbox"
          value="Bangalore"
          checked={selectedLocations.includes('Bangalore')}
          onChange={onChangeLocation}
        />
        <label htmlFor="Bangalore" className="salary-label-para">
          Bangalore
        </label>
      </div>

      <div className="checkbox-container">
        <input
          id="Chennai"
          className="checkbox"
          type="checkbox"
          value="Chennai"
          checked={selectedLocations.includes('Chennai')}
          onChange={onChangeLocation}
        />
        <label htmlFor="Chennai" className="salary-label-para">
          Chennai
        </label>
      </div>

      <div className="checkbox-container">
        <input
          id="Delhi"
          className="checkbox"
          type="checkbox"
          value="Delhi"
          checked={selectedLocations.includes('Delhi')}
          onChange={onChangeLocation}
        />
        <label htmlFor="Delhi" className="salary-label-para">
          Delhi
        </label>
      </div>

      <div className="checkbox-container">
        <input
          id="Mumbai"
          className="checkbox"
          type="checkbox"
          value="Mumbai"
          checked={selectedLocations.includes('Mumbai')}
          onChange={onChangeLocation}
        />
        <label htmlFor="Mumbai" className="salary-label-para">
          Mumbai
        </label>
      </div>
    </div>
  )
}

export default LocationType
