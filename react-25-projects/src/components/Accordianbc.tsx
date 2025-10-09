import { useState } from "react";
import { data } from "../constants/data";

const Accordionbc = () => {
    const [selected, setSelected] = useState<string | number | null>(null);
    const [enableMultiSelection, setEnableMultiSelection] = useState<boolean>(false);
    const [multiple, setMultiple] = useState<(number | string)[]>([])

    const handleSingleSelection = (currentId: number | string) => {
        setSelected(currentId === selected ? null : currentId)
        console.log(selected)
    }

    const handleMultiSelection = (currentId: number | string ) => {
        let cpyMultiple = [...multiple];
        const findIndexOfCurrentId = cpyMultiple.indexOf(currentId);
        if (findIndexOfCurrentId === -1) {
            cpyMultiple.push(currentId)
        } else {
            cpyMultiple.splice(findIndexOfCurrentId,1)
        }
        setMultiple(cpyMultiple);
    }

    return (
      <div>
        <div className="flex justify-center">
            <button onClick={() => setEnableMultiSelection(!enableMultiSelection)} className="border-2 p-2 mb-6 cursor-pointer">Enable Multi Selection</button>
        </div>
        <div>
          {data.length > 0 ? (
            <div>
              {data.map((dataItem) => (
                <div className="mb-4">
                  <div onClick={enableMultiSelection
                    ? () => handleMultiSelection(dataItem.id)                   
                    : () => handleSingleSelection(dataItem.id)} 
                    className="flex justify-center cursor-pointer border-2">
                    <h3>{dataItem.question}</h3>
                    <span>+</span>
                  </div>
                  {
                    enableMultiSelection
                    ? multiple.indexOf(dataItem.id) !== -1 && (
                        <div>
                            {dataItem.answer}
                        </div>
                    )
                    : selected === dataItem.id && (
                        <div>
                            {dataItem.answer}
                        </div>
                    )
                  }
                  {/* {
                    dataItem.id === selected ? 
                    <div>
                        {dataItem.answer}
                    </div>
                    : <div></div>
                  } */}
                </div>
              ))}
            </div>
          ) : (
            <div>No Content</div>
          )}
        </div>
      </div>
    );
}

export default Accordionbc;