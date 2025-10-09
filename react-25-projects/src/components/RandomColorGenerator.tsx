import { useState } from "react";
import { hex } from "../constants/data";
import { randomColorUtility } from "../utils/utilityFunctions";

const RandomColorGenerator = () => {
    const [typeOfColor, setTypeOfColor] = useState<string>("hex");
    const [color, setColor] = useState<string>("#000000");

    function handleHexColor() {
        // #123456
        let hexColor = "#";
        
        for(let i=0; i<6; i++){
            hexColor += hex[randomColorUtility(hex.length)]
        }
        console.log(hexColor)
        setColor(hexColor)
    }

    function handleRgbColor() {
        
    }

    return (
        <div 
            style={{
                width: "100vw",
                height: "100vh",
                background: color,
            }}
        >
            <div className="flex justify-center space-x-3">
                <button onClick={() => setTypeOfColor("hex")} className="border-2 p-2 text-white cursor-pointer">Create Hex Color</button>
                <button onClick={() => setTypeOfColor("rgb")} className="border-2 p-2 text-white cursor-pointer">Create RGB Color</button>
                <button onClick={() => typeOfColor === 'hex' ? handleHexColor() : handleRgbColor()} className="border-2 p-2 text-white cursor-pointer">Generate Random Color</button>
            </div>
        </div>
    )
}

export default RandomColorGenerator;