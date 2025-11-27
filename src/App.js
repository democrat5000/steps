import "./index.css";
import { useState } from "react";

// messages are from CSS file
const messages = [
	"Learn React ⚛️",
	"Apply for jobs 💼",
	"Invest your new income 🤑",
];
export default function App() {
	const [step, setStep] = useState(1);
	const [isOpen, setIsOpen] = useState(true);

	function handlePrevious() {
		// prevents 0 and negative values
		// pass state as argument in arrow function
		if (step > 1) {
			setStep((s) => s - 1);
		}
	}

	function handleNext() {
		if (step < 3) {
			// prevents values > 3
			// update state twice
			setStep((s) => s + 1);
			// setStep((s) => s + 1);
		}
	}

	return (
		// fragment good for returning 2 elements [<button> and isOpen JS expression]
		<>
			{/*we can type short 1 line functions in-line*/}
			{/* this button renders all the time. it's not in isOpen function*/}
			<button className='close' onClick={() => setIsOpen((is) => !is)}>
				&times;
			</button>

			{isOpen && (
				<div className='steps'>
					<div className='numbers'>
						<div className={step >= 1 ? "active" : ""}>1</div>
						<div className={step >= 2 ? "active" : ""}>2</div>
						<div className={step >= 3 ? "active" : ""}>3</div>
					</div>
					<p className='message'>
						{/* array is 0 based index, hence -1*/}
						Step {step}:{messages[step - 1]}
					</p>
					<div className='buttons'>
						<button
							style={{ backgroundColor: "#7950f2", color: "#fff" }}
							onClick={handlePrevious}
						>
							Previous
						</button>
						<button
							style={{ backgroundColor: "#7950f2", color: "#fff" }}
							onClick={handleNext}
						>
							Next
						</button>
					</div>
				</div>
			)}
		</>
	);
}
