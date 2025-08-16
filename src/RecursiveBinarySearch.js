import React, { useState, useEffect, useRef } from "react";

// Helper function to perform one step of binary search
const binarySearchStep = (arr, target, low, high) => {
  if (low > high) {
    return { found: false, index: -1, low, high, mid: -1, message: "Target not found" };
  }

  const mid = Math.floor((low + high) / 2);
  const midValue = arr[mid];

  if (target === midValue) {
    return { found: true, index: mid, low, high, mid, message: `Target ${target} found at index ${mid}` };
  } else if (target > midValue) {
    return { found: false, index: -1, low: mid + 1, high, mid, message: `Target ${target} > ${midValue}, search right half` };
  } else {
    return { found: false, index: -1, low, high: mid - 1, mid, message: `Target ${target} < ${midValue}, search left half` };
  }
};

export default function BinarySearchVisualizer() {
  const initialArray = [];
  const [array, setArray] = useState(initialArray);
  const [target, setTarget] = useState(24);
  const [currentLow, setCurrentLow] = useState(0);
  const [currentHigh, setCurrentHigh] = useState(array.length - 1);
  const [currentMid, setCurrentMid] = useState(-1);
  const [foundIndex, setFoundIndex] = useState(null);
  const [steps, setSteps] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [stepMessage, setStepMessage] = useState("");

  const intervalRef = useRef(null); // To store the interval ID for clearing

  // Reset the search state when array or target changes
  useEffect(() => {
    resetSearch();
  }, [array, target]);

  const resetSearch = () => {
    setCurrentLow(0);
    setCurrentHigh(array.length - 1);
    setCurrentMid(-1);
    setFoundIndex(null);
    setSteps([]);
    setIsSearching(false);
    setStepMessage("");
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const startSearchVisualization = () => {
    resetSearch(); // Reset before starting a new search
    setIsSearching(true);
    let low = 0;
    let high = array.length - 1;

    intervalRef.current = setInterval(() => {
      const stepResult = binarySearchStep(array, target, low, high);
      
      // Update state for visualization
      setCurrentLow(stepResult.low);
      setCurrentHigh(stepResult.high);
      setCurrentMid(stepResult.mid);
      setStepMessage(stepResult.message);
      setSteps(prevSteps => [...prevSteps, stepResult]); // Store each step

      if (stepResult.found) {
        setFoundIndex(stepResult.index);
        setIsSearching(false);
        clearInterval(intervalRef.current);
      } else if (stepResult.index === -1 && stepResult.low > stepResult.high) {
        // Not found, and search space exhausted
        setFoundIndex(-1);
        setIsSearching(false);
        clearInterval(intervalRef.current);
      } else {
        // Continue to the next step
        low = stepResult.low;
        high = stepResult.high;
      }
    }, 1000); // 1-second delay between steps
  };

  const handleArrayChange = (event) => {
    // Convert string input to numbers, filter out invalid numbers, and sort
    const newArr = event.target.value.split(',').map(Number).filter(n => !isNaN(n)).sort((a, b) => a - b);
    setArray(newArr);
    resetSearch();
  };

  const handleTargetChange = (event) => {
    setTarget(Number(event.target.value));
    resetSearch();
  };

  return (
    <div style={styles.container}>
      <h1>Binary Search Visualizer</h1>

      <div style={styles.controls}>
        <div>
          <label htmlFor="arrayInput">Array (comma-separated, will be sorted): </label>
          <input 
            type="text" 
            id="arrayInput" 
            value={array.join(',')} 
            onChange={handleArrayChange} 
            style={styles.input}
          />
        </div>

        <div style={{ marginTop: '10px' }}>
          <label htmlFor="targetInput">Target Value: </label>
          <input 
            type="number" 
            id="targetInput" 
            value={target} 
            onChange={handleTargetChange} 
            style={styles.input}
          />
        </div>

        <button 
          onClick={startSearchVisualization} 
          disabled={isSearching || !array.length} 
          style={styles.button}
        >
          Start Search
        </button>
        <button 
          onClick={resetSearch} 
          disabled={!isSearching && foundIndex === null} // Disable if not searching and no previous result
          style={{ ...styles.button, backgroundColor: '#dc3545', marginLeft: '10px' }}
        >
          Reset
        </button>
      </div>

      {/* Array Visualization */}
      <div style={styles.arrayContainer}>
        {array.map((item, index) => (
          <div 
            key={index} 
            style={{ 
              ...styles.arrayItem,
              backgroundColor: 
                index === foundIndex ? '#28a745' : // Found item
                index === currentMid ? '#007bff' : // Current middle element
                (index >= currentLow && index <= currentHigh && isSearching) ? '#ffc107' : // Active search range
                '#f0f0f0', // Default
              color: index === foundIndex || index === currentMid ? 'white' : 'black',
            }}
          >
            {item}
            {index === currentLow && isSearching && <span style={styles.pointerLabel}>Low</span>}
            {index === currentHigh && isSearching && <span style={styles.pointerLabel}>High</span>}
            {index === currentMid && isSearching && <span style={styles.pointerLabel}>Mid</span>}
          </div>
        ))}
      </div>

      {/* Step Information */}
      {stepMessage && (
        <div style={styles.stepInfo}>
          <p><strong>Current Step:</strong> {stepMessage}</p>
          {isSearching && <p>Searching between indices: {currentLow} - {currentHigh}</p>}
        </div>
      )}

      {/* Final Result */}
      {foundIndex !== null && !isSearching && (
        <div style={styles.resultInfo}>
          {foundIndex !== -1 ? (
            <p>Element {target} found at index: {foundIndex}</p>
          ) : (
            <p>Element {target} not found in the array.</p>
          )}
        </div>
      )}

      {/* History of Steps */}
      <div style={styles.stepsLog}>
        <h2>Search Steps History:</h2>
        {steps.map((step, idx) => (
          <p key={idx}>
            Step {idx + 1}: {step.message} (Low: {step.low}, High: {step.high}, Mid: {step.mid})
          </p>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
  },
  controls: {
    marginBottom: '20px',
  },
  input: {
    padding: '8px',
    marginRight: '10px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    width: '300px',
  },
  button: {
    padding: '10px 15px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  arrayContainer: {
    display: 'flex',
    gap: '5px',
    border: '1px solid #ddd',
    padding: '10px',
    backgroundColor: '#f9f9f9',
    minHeight: '60px',
    alignItems: 'center',
    marginBottom: '20px',
    flexWrap: 'wrap', // Allow items to wrap
  },
  arrayItem: {
    position: 'relative',
    padding: '10px 15px',
    border: '1px solid #bbb',
    borderRadius: '4px',
    minWidth: '40px',
    textAlign: 'center',
    transition: 'background-color 0.5s ease', // Smooth transition for highlighting
  },
  pointerLabel: {
    position: 'absolute',
    top: '-20px',
    left: '50%',
    transform: 'translateX(-50%)',
    fontSize: '0.7em',
    fontWeight: 'bold',
    color: '#333',
    whiteSpace: 'nowrap',
  },
  stepInfo: {
    marginTop: '20px',
    padding: '10px',
    border: '1px solid #007bff',
    borderRadius: '4px',
    backgroundColor: '#e7f3ff',
  },
  resultInfo: {
    marginTop: '20px',
    padding: '10px',
    border: '1px solid #28a745',
    borderRadius: '4px',
    backgroundColor: '#d4edda',
    fontWeight: 'bold',
    color: '#155724',
  },
  stepsLog: {
    marginTop: '30px',
    borderTop: '1px solid #eee',
    paddingTop: '20px',
  }
};