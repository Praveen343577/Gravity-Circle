import Silk from './components/Silk/Silk';
import GravityOverlay from './components/GravityOverlay/GravityOverlay';
import './App.css';

function App() {
  return (
    <div className="app-container">
      {/* Layer 0: Background Animation */}
      <div className="layer background-layer">
        <Silk
          speed={5}
          scale={1}
          color="#7B7481"
          noiseIntensity={1.5}
          rotation={0}
        />
      </div>

      {/* Layer 1: Physics Engine */}
      <div className="layer physics-layer">
        <GravityOverlay />
      </div>

      {/* Layer 2: UI Overlay (Optional Hint) */}
      <div className="layer ui-layer">
        <h1>Gravity Test</h1>
        <p>Tilt your device or move your mouse</p>
      </div>
    </div>
  );
}

export default App;