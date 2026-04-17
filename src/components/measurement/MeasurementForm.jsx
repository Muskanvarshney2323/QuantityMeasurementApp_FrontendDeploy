import UnitDropdown from "./UnitDropdown";

function MeasurementForm({
  operation,
  formData,
  units,
  handleInputChange,
  onCalculate,
  loading
}) {
  const isConvert = operation === "convert";

  const handleClear = () => {
    handleInputChange("value", "");
    handleInputChange("value1", "");
    handleInputChange("value2", "");
  };

  return (
    <div className="form-panel measurement-form-fixed">
      {isConvert ? (
        <>
          <div className="form-row convert-fixed">
            <input
              type="number"
              className="measurement-field"
              placeholder="Enter value"
              value={formData.value}
              onChange={(e) => handleInputChange("value", e.target.value)}
            />

            <UnitDropdown
              className="measurement-field"
              value={formData.fromUnit}
              options={units}
              onChange={(value) => handleInputChange("fromUnit", value)}
            />

            <UnitDropdown
              className="measurement-field"
              value={formData.toUnit}
              options={units}
              onChange={(value) => handleInputChange("toUnit", value)}
            />
          </div>
        </>
      ) : (
        <>
          <div className="form-row two-lines">
            <input
              type="number"
              className="measurement-field"
              placeholder="Enter first value"
              value={formData.value1}
              onChange={(e) => handleInputChange("value1", e.target.value)}
            />

            <UnitDropdown
              className="measurement-field"
              value={formData.unit1}
              options={units}
              onChange={(value) => handleInputChange("unit1", value)}
            />
          </div>

          <div className="form-row two-lines">
            <input
              type="number"
              className="measurement-field"
              placeholder="Enter second value"
              value={formData.value2}
              onChange={(e) => handleInputChange("value2", e.target.value)}
            />

            <UnitDropdown
              className="measurement-field"
              value={formData.unit2}
              options={units}
              onChange={(value) => handleInputChange("unit2", value)}
            />
          </div>
        </>
      )}

      <div className="form-buttons">
        <button
          type="button"
          className="primary-btn full-width"
          onClick={onCalculate}
          disabled={loading}
        >
          {loading ? "Calculating..." : "Calculate"}
        </button>

        <button
          type="button"
          className="secondary-btn full-width"
          onClick={onCalculate}
          disabled={loading}
        >
          ⟲ Recalculate
        </button>

        <button
          type="button"
          className="clear-btn full-width"
          onClick={handleClear}
          disabled={loading}
        >
          🗑️ Clear
        </button>
      </div>
    </div>
  );
}

export default MeasurementForm;